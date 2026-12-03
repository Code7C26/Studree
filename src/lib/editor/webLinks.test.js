import { test } from 'node:test'
import assert from 'node:assert/strict'
import { webLinkHref, handleWebLinkClick } from './webLinks.js'

test('webLinkHref: abre http, https y mailto; un dominio suelto va con https', () => {
  assert.equal(webLinkHref('https://youtube.com/watch?v=abc'), 'https://youtube.com/watch?v=abc')
  assert.equal(webLinkHref('  http://unc.edu.ar  '), 'http://unc.edu.ar/')
  assert.equal(webLinkHref('mailto:profe@unc.edu.ar'), 'mailto:profe@unc.edu.ar')
  assert.equal(webLinkHref('youtube.com/watch?v=abc'), 'https://youtube.com/watch?v=abc')
  assert.equal(webLinkHref('www.unc.edu.ar'), 'https://www.unc.edu.ar/')
})

test('webLinkHref: nunca abre javascript:, adjuntos, texto suelto ni vacíos', () => {
  assert.equal(webLinkHref('javascript:alert(1)'), null)
  assert.equal(webLinkHref('adjunto:123e4567-e89b-12d3-a456-426614174000'), null)
  assert.equal(webLinkHref('https://'), null)
  assert.equal(webLinkHref('video de la clase'), null)
  assert.equal(webLinkHref(''), null)
  assert.equal(webLinkHref(undefined), null)
})

/** Evento de click falso sobre un link con ese href. */
function clickOn(href, button = 0) {
  let prevented = false
  const anchor = { getAttribute: () => href }
  return {
    event: { button, target: { closest: () => anchor }, preventDefault: () => { prevented = true } },
    prevented: () => prevented,
  }
}

test('handleWebLinkClick: un click en un link web lo abre y corta el click del editor', () => {
  const opened = []
  const { event, prevented } = clickOn('https://youtube.com')
  assert.equal(handleWebLinkClick(event, (href) => opened.push(href)), true)
  assert.deepEqual(opened, ['https://youtube.com/'])
  assert.equal(prevented(), true)
})

test('handleWebLinkClick: adjuntos, otros botones y clicks fuera de un link siguen de largo', () => {
  const opened = []
  const open = (href) => opened.push(href)
  assert.equal(handleWebLinkClick(clickOn('adjunto:123e4567-e89b-12d3-a456-426614174000').event, open), false)
  assert.equal(handleWebLinkClick(clickOn('https://youtube.com', 2).event, open), false)
  assert.equal(handleWebLinkClick({ button: 0, target: { closest: () => null } }, open), false)
  assert.equal(handleWebLinkClick({ button: 0, target: null }, open), false)
  assert.deepEqual(opened, [])
})
