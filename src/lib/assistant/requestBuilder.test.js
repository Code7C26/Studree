import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildHistory, scopeOptions, resolveScopeType, buildScope, lockedActionMessage, actionScopeOptions, MAX_MESSAGE,
  requestMode, blockReason, RESULT_WINDOW_ACTIONS,
} from './requestBuilder.js'
import { validateRequest } from '../../../supabase/functions/assistant/request.js'

// Ids reales: el servidor exige UUID en scope.id y selection.sheetId.
const SUB = 'a1111111-1111-4111-8111-111111111111'
const CAR = 'c1111111-1111-4111-8111-111111111111'
const SH = 'b1111111-1111-4111-8111-111111111111'

const ctx = {
  subject: { id: SUB, name: 'Bio' },
  career: { id: CAR, name: 'Medicina' },
  sheetId: SH,
  getSelection: () => null,
  apply: () => ({ ok: true }),
}

test('buildHistory mapea roles, recorta largo y cantidad y descarta vacíos', () => {
  const messages = [
    { role: 'user', text: '' },
    ...Array.from({ length: 30 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', text: `m${i}` })),
    { role: 'assistant', text: 'x'.repeat(MAX_MESSAGE + 50) },
  ]
  const h = buildHistory(messages)
  assert.equal(h.length, 20)
  assert.equal(h.at(-1).role, 'model')
  assert.equal(h.at(-1).text.length, MAX_MESSAGE)
  assert.ok(h.every((t) => t.role === 'user' || t.role === 'model'))
  assert.ok(h.every((t) => t.text !== ''))
})

test('el historial armado pasa la validación del servidor', () => {
  const history = buildHistory([
    { role: 'user', text: 'a'.repeat(9000) },
    { role: 'assistant', text: 'b'.repeat(60000) },
  ])
  const r = validateRequest({ action: 'chat', message: 'hola', history, mode: 'notes', scope: { type: 'all' } })
  assert.equal(r.ok, true)
})

test('scopeOptions: free bloquea carrera y todas; premium no', () => {
  assert.deepEqual(
    scopeOptions(ctx, 'free').map((o) => [o.value, o.locked]),
    [['sheet', false], ['subject', false], ['career', true], ['all', true]],
  )
  assert.ok(scopeOptions(ctx, 'premium').every((o) => !o.locked))
  assert.deepEqual(scopeOptions(null, 'premium').map((o) => o.value), ['all'])
})

test('resolveScopeType respeta lo elegido si se puede y si no cae en lo preferido', () => {
  const free = scopeOptions(ctx, 'free')
  assert.equal(resolveScopeType('sheet', free), 'sheet')
  assert.equal(resolveScopeType('all', free), 'subject')
  assert.equal(resolveScopeType(null, scopeOptions(null, 'premium')), 'all')
  assert.equal(resolveScopeType('subject', scopeOptions(null, 'free')), null)
})

test('buildScope arma el id según el tipo y devuelve null si falta', () => {
  assert.deepEqual(buildScope('sheet', ctx), { type: 'sheet', id: SH })
  assert.deepEqual(buildScope('subject', ctx), { type: 'subject', id: SUB })
  assert.deepEqual(buildScope('career', ctx), { type: 'career', id: CAR })
  assert.deepEqual(buildScope('all', null), { type: 'all' })
  assert.equal(buildScope('subject', null), null)
  assert.equal(buildScope(null, ctx), null)
})

test('lockedActionMessage: free no tiene repaso ni plan; premium sí; el resto nunca se bloquea', () => {
  assert.match(lockedActionMessage('weak_review', 'free'), /Premium/)
  assert.match(lockedActionMessage('study_plan', 'free'), /Premium/)
  assert.equal(lockedActionMessage('weak_review', 'premium'), null)
  assert.equal(lockedActionMessage('summary', 'free'), null)
  assert.equal(lockedActionMessage('chat', 'free'), null)
})

test('chips de la segunda etapa: huecos libre, conexiones de Premium', () => {
  assert.equal(typeof actionLabel('gaps'), 'string')
  assert.equal(typeof actionLabel('connections'), 'string')
  assert.equal(lockedActionMessage('gaps', 'free'), null)
  assert.match(lockedActionMessage('connections', 'free'), /Premium/)
  assert.equal(lockedActionMessage('connections', 'premium'), null)
})

test('actionScopeOptions: hoja, materia o espacio (sin "todas"); el espacio es de Premium', () => {
  assert.deepEqual(
    actionScopeOptions(ctx, 'free').map((o) => [o.value, o.locked]),
    [['sheet', false], ['subject', false], ['career', true]],
  )
  assert.deepEqual(
    actionScopeOptions(ctx, 'premium').map((o) => [o.value, o.locked]),
    [['sheet', false], ['subject', false], ['career', false]],
  )
  assert.deepEqual(actionScopeOptions({ ...ctx, sheetId: null }, 'premium').map((o) => o.value), ['subject', 'career'])
  assert.deepEqual(actionScopeOptions(null, 'premium'), [])
})

test('toda acción con cualquier alcance elegido pasa la validación del servidor', () => {
  for (const action of ['summary', 'quiz', 'weak_review', 'study_plan', 'gaps', 'connections']) {
    for (const type of ['sheet', 'subject', 'career']) {
      const r = validateRequest({ action, message: '', history: [], mode: 'notes', scope: buildScope(type, ctx) })
      assert.equal(r.ok, true, `${action} · ${type}`)
    }
  }
})

test('RESULT_WINDOW_ACTIONS: plan, huecos y conexiones (resumen y prueba tienen su ventana)', () => {
  assert.deepEqual(RESULT_WINDOW_ACTIONS, ['study_plan', 'gaps', 'connections'])
})

test('Ruling R: quiz_grade siempre va en modo notes (nunca gasta el cupo externo)', () => {
  assert.equal(requestMode('quiz_grade', 'external'), 'notes')
  assert.equal(requestMode('quiz_grade', 'notes'), 'notes')
  assert.equal(requestMode('chat', 'external'), 'external')
  assert.equal(requestMode('quiz', 'notes'), 'notes')
  const r = validateRequest({
    action: 'quiz_grade', mode: requestMode('quiz_grade', 'external'), scope: { type: 'subject', id: SUB },
    answers: [{ id: 'q1', question: 'a', expected: 'b', given: 'c' }],
  })
  assert.equal(r.ok, true)
  assert.equal(r.value.mode, 'notes')
})

test('blockReason: ocupado, sin alcance o prueba abierta frenan el pedido (en ese orden)', () => {
  const scope = { type: 'subject', id: SUB }
  assert.equal(blockReason({ running: true, scopeValue: scope, action: 'chat', quizOpen: false }), 'busy')
  assert.equal(blockReason({ running: false, scopeValue: null, action: 'chat', quizOpen: false }), 'no_scope')
  assert.equal(blockReason({ running: false, scopeValue: scope, action: 'quiz', quizOpen: true }), 'quiz_open')
  assert.equal(blockReason({ running: false, scopeValue: scope, action: 'weak_review', quizOpen: true }), 'quiz_open')
  assert.equal(blockReason({ running: false, scopeValue: scope, action: 'chat', quizOpen: true }), null)
  assert.equal(blockReason({ running: false, scopeValue: scope, action: 'quiz_grade', quizOpen: true }), null)
  assert.equal(blockReason({ running: false, scopeValue: scope, action: 'quiz', quizOpen: false }), null)
})

import { actionLabel, buildRequest } from './requestBuilder.js'

test('buildRequest: todo pedido lleva uiLang y la corrección va siempre en modo notes', () => {
  const scope = { type: 'all' }
  assert.deepEqual(
    buildRequest({ fields: { action: 'chat', message: 'hola' }, history: [], mode: 'external', scope, lang: 'en' }),
    { message: 'hola', action: 'chat', history: [], mode: 'external', scope, uiLang: 'en' },
  )
  const grade = buildRequest({ fields: { action: 'quiz_grade', answers: [] }, history: [], mode: 'external', scope, lang: 'es' })
  assert.equal(grade.mode, 'notes')
  assert.equal(grade.uiLang, 'es')
  assert.equal(grade.message, '')
})

test('etiquetas, alcances y avisos de Premium en cada idioma', () => {
  assert.equal(actionLabel('quiz', 'es'), 'Tomame examen')
  assert.equal(actionLabel('quiz', 'en'), 'Quiz me')
  assert.equal(lockedActionMessage('connections', 'free', 'en'), 'Connections between topics are part of Premium.')
  const labels = scopeOptions(ctx, 'free', 'en').map((option) => option.label)
  assert.deepEqual(labels, ['This sheet', 'This subject', 'The space', 'All my subjects'])
  assert.deepEqual(scopeOptions(ctx, 'free', 'es').map((option) => option.label), ['Esta hoja', 'Esta materia', 'El espacio', 'Todas mis materias'])
})

import { blockNotice } from './requestBuilder.js'

test('blockNotice: el aviso de cada motivo, y el de la tarjeta de un atajo cuando responde el chat', () => {
  assert.equal(blockNotice('busy', { lang: 'es' }), 'El Brote todavía está respondiendo: probá cuando termine.')
  assert.equal(blockNotice('busy', { inline: true, lang: 'es' }), 'El Brote está respondiendo en el chat: probá cuando termine.')
  assert.equal(blockNotice('busy', { inline: true, lang: 'en' }), 'The Sprout is answering in the chat: try again when it finishes.')
  assert.equal(blockNotice('no_scope', { lang: 'en' }), 'Open a subject to ask the Sprout (or go Premium to ask about all of them).')
  assert.equal(blockNotice('quiz_open', { lang: 'es' }), 'Terminá o descartá la prueba abierta para pedir otra.')
  assert.equal(blockNotice('otro', { lang: 'es' }), undefined)
})

import { focusFields, FOCUS_ACTIONS } from './requestBuilder.js'

test('actionScopeOptions: "Esta hoja" lleva la fecha de la hoja activa si se conoce', () => {
  const withDate = { ...ctx, sheetCreatedAt: '2026-10-12T15:00:00Z' }
  assert.equal(actionScopeOptions(withDate, 'premium', 'es')[0].label, 'Esta hoja · 12/10')
  assert.equal(actionScopeOptions(withDate, 'premium', 'en')[0].label, 'This sheet · 10/12')
  assert.equal(actionScopeOptions(ctx, 'premium', 'es')[0].label, 'Esta hoja')
})

test('focusFields: solo resumen y prueba llevan el pedido en particular, recortado y sin vacíos', () => {
  assert.deepEqual(FOCUS_ACTIONS, ['summary', 'quiz'])
  assert.deepEqual(focusFields('summary', '  solo Mitosis  '), { message: 'solo Mitosis' })
  assert.deepEqual(focusFields('quiz', 'las hojas del 12/10 y 15/10'), { message: 'las hojas del 12/10 y 15/10' })
  assert.deepEqual(focusFields('summary', '   '), {})
  assert.deepEqual(focusFields('quiz', null), {})
  assert.deepEqual(focusFields('gaps', 'solo Mitosis'), {})
  assert.equal(focusFields('summary', 'x'.repeat(MAX_MESSAGE + 10)).message.length, MAX_MESSAGE)
})

test('un resumen o una prueba con pedido en particular pasan la validación del servidor', () => {
  for (const action of FOCUS_ACTIONS) {
    const r = validateRequest({ action, ...focusFields(action, 'solo Mitosis'), history: [], mode: 'notes', scope: buildScope('subject', ctx) })
    assert.equal(r.ok, true, action)
    assert.equal(r.value.message, 'solo Mitosis')
  }
})
