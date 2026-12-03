# Changelog — Studree

> Formato basado en [Keep a Changelog](https://keepachangelog.com/) y
> [Semantic Versioning](https://semver.org/).
> Cada entrada incluye: fecha, tipo de cambio, archivos afectados y request original.

---

## [0.26.23] — 2026-12-03

### Fixed — Los links a páginas web de una hoja no se abrían

> Request: "ahí puse un link y no me llevó".

- `src/lib/editor/webLinks.js` (nuevo): `webLinkHref`, `handleWebLinkClick` y la extensión
  `WebLinkClick`: tocar un link `http`, `https` o `mailto` lo abre en otra pestaña. Un dominio sin
  protocolo se abre con `https://`; `javascript:` y los adjuntos no.
- `src/components/features/sheetEditor/SheetEditor.jsx`: suma `WebLinkClick` (el link de TipTap
  sigue con `openOnClick: false`).
- `src/lib/editor/webLinks.test.js`: tests de qué se abre y qué no.
- Docs: `docs/features/sheet-editor.md` (Links a páginas web) y `docs/MANUAL_USUARIO.md` (Enlace).

---

## [0.26.22] — 2026-12-03

### Docs — Manual de usuario al día con Espacios y el Brote

> Request: "dale corregí el manual de usuario".

- `docs/MANUAL_USUARIO.md`: "carrera" pasa a "espacio" donde es el nombre de la app (niveles,
  menú, crear un espacio, mapa, papelera); el Brote pregunta "¿Sobre qué?" y acepta "¿Algo en
  particular?"; el examen arma 5 preguntas mezcladas (no se elige cantidad ni tipo); exportar
  explica el alcance y los formatos sin "para IA" ni "para Obsidian"; la tabla de planes corrige
  el alcance del plan gratis (hoja o materia) y suma conocimiento externo y huecos.

---

## [0.26.21] — 2026-12-02

### Changed — Exportar: los formatos dicen qué son, no para quién

> Request: "cuando tocás exportar también dice .md único para IA y .zip para Obsidian. Suena que es
> exclusivamente para eso, no me gusta, cambialo".

- `src/lib/i18n/{es,en}/importExport.js`: `export.intro`, `formatMd` y `formatZip` describen el
  archivo ("Un solo .md, con todas las hojas juntas", ".zip con carpetas, una hoja por archivo")
  en vez de nombrar la IA u Obsidian. "Copiar para IA" no cambia: ese botón sí arma el texto para una IA.

---

## [0.26.20] — 2026-12-02

### Added — Brote: resumir o tomar examen sobre temas u hojas en particular

> Request: "también se tiene que poder resumir sobre hojas, o tomarme examen sobre hojas o temas [...] así
> también puede ser unas 3 hojas" → se eligió la opción simple, sin tocar el servidor.

- `src/components/features/assistant/AssistantPanel.jsx`: campo opcional "¿Algo en particular?" en
  el "¿Sobre qué?" de Resumir y Tomame examen.
- `src/lib/assistant/requestBuilder.js`: `FOCUS_ACTIONS`, `focusFields`; "Esta hoja · 12/10" en
  `actionScopeOptions`.
- `src/hooks/useAssistant.js`: `runAction(action, scopeType, focus)` manda el texto como `message`.
- `src/pages/SubjectFolderPage.jsx` + `src/lib/assistant/bridge.js`: el contexto lleva
  `sheetCreatedAt` de la hoja activa.
- i18n: `assistant.picker.focusLabel`, `assistant.picker.focusPlaceholder`, `assistant.scope.sheetOn`.
- Tests: `requestBuilder.test.js`. Docs: `docs/features/assistant.md`.
- Sin cambios en la Edge Function `assistant` (ya aceptaba `message` en `summary` y `quiz`).

---

## [0.26.19] — 2026-12-02

### Changed — "Carreras" pasa a llamarse "Espacios"

> Request: "deepseek estaba cambiando el nombre del apartado de carreras a espacios y no terminó, completa eso".

- Textos en `src/lib/i18n/es/*` y `src/lib/i18n/en/*` (navegación, panel, formulario, explorador,
  Inicio, perfil, importar/exportar, landing, planes, papelera, compartir, Brote): "carrera" →
  "espacio" / "career" → "space". Tests de textos actualizados.
- `careerMap.form.usesPrereqHint`: "requisitos entre sí, como en una carrera" (el "(espacio)" que
  había quedado no tenía sentido).
- Sin cambios en código, rutas (`/carreras`), tablas ni en el formato de export (`carrera:`).

### Changed — Brote: elegir sobre qué antes de cada función y sin rastro en el chat

> Request: "todas las funcionalidades del brote necesito que se pueda elegir antes de que se activen si es por
> hoja, materia o toda la carrera. y que se borre el registro de lo que se hizo en el chat del brote".

- `src/lib/assistant/requestBuilder.js`: `actionScopeOptions` (hoja, materia o espacio; el espacio
  es Premium) y `RESULT_WINDOW_ACTIONS`; se borra `actionScope` (huecos y conexiones ya no tienen
  alcance fijo).
- `src/lib/assistant/chatState.js`: `markBusy` (ocupado sin mensaje) e `isResultEvent`.
- `src/hooks/useAssistant.js`: `run({ silent })`, `runAction(action, scopeType)`, `actionResult`
  con `closeActionResult`, `acceptResultProposal` y `rejectResultProposal`; la corrección de la
  prueba también corre en silencio.
- `src/components/features/assistant/AssistantPanel.jsx`: "¿Sobre qué?" al tocar un chip.
- `src/components/features/assistant/ActionResultWindow.jsx` (nuevo): ventana del resultado de
  Plan de estudio, Detectar huecos y Conexiones.
- i18n: `assistant.picker`, `assistant.result`, `assistant.notices.pickScope`; "Resumir materia"
  → "Resumir"; se borran `notices.noSubject` y `notices.gradeLabel` (ya no se usan).
- Tests: `requestBuilder.test.js` y `chatState.test.js`.
- `docs/features/assistant.md`: panel, elegir alcance y "sin rastro".

---

## [0.26.18] — 2026-12-02

### Fixed — Mi estudio y Perfil abren sin señal

> Request: "la parte de mi estudio y perfil son las que se quedan en el fondo gris" (sin wifi).

- `vite.config.js`: plugin `swAssetList` que emite `sw-assets.json` con todos los archivos del
  build (chunks lazy incluidos).
- `public/sw.js`: en `install` precachea el shell **y** toda esa lista (cache `studree-shell-v3`).
  Antes solo se cacheaba un chunk cuando se visitaba online; Mi estudio y Perfil quedaban en
  gris offline porque su `import()` no tenía archivo.
- `docs/features/mobile.md`: se documenta el precache completo.

---

## [0.26.17] — 2026-12-02

### Fixed — Abrir varias cosas sin señal ya no traba la app

> Request: "si abro varias cosas como que se termina trabando y no me muestra nada" (probando sin wifi).

- `src/services/supabase.client.js`: `fetch` con corte para el cliente de Supabase. Sin
  conexión rechaza al instante; con wifi sin internet aborta a los 10 s. Los services caen a
  la cache (`localStorage`, ADR-007) en lugar de dejar las pantallas cargando.
- `public/sw.js`: la navegación corta a los 8 s y sirve el shell cacheado si la red no contesta.
- `docs/features/mobile.md`: se documenta el corte de red.

---

## [0.26.16] — 2026-12-02

### Fixed — El explorador navegable sin señal

> Request: dejar la app lista para mostrarla en el notebook y el celular en la feria (demo sin wifi).

- `src/hooks/useExplorerTree.js`: si Supabase falla sin conexión pero hay carreras en cache,
  el árbol se arma igual (ADR-007) en lugar de vaciarse. Antes el explorador quedaba vacío y
  no había forma de entrar a una materia guardada offline.
- `docs/features/mobile.md`: se documenta la lectura sin señal del explorador.

---

## [0.26.15] — 2026-12-02

### Changed — Actualización del pitch y piezas imprimibles

> Request: actualizar la presentación (5 cambios) y crear credenciales, folleto, banner y hoja de feedback.

- `pitch/index.html` (local, fuera del repo): diapositiva 7 (jerarquía "carrera o curso" y el Brote
  pide "Aceptar" antes de modificar), 9 (240+ commits), 10 (lenguaje carrera/curso y clave de la IA
  en una Edge Function), 12 (el mercado incluye cursos y capacitaciones) y 14 (tercer bloque de
  portabilidad `.md` · `.zip` · Copiar para IA).
- Nuevas piezas en `pitch/print/`: `credenciales.html` (A4, 2 tarjetas de 85 × 120 mm),
  `folleto.html` (80 × 160 mm con QR; la versión A4 queda en `folleto-a4.html`),
  `banner.html` (900 × 1800 mm: "STUDREE." + vista de la app con hoja y El Brote citando, 3 pills y QR grande;
  sin sombras ni grano, renglones vectoriales para impresión nítida) y
  `hoja-feedback-a4.html` (A4 apaisado para completar). Cada una
  ocupa una sola página al exportar a PDF.
- `pitch/print/folleto-3up-a4.html` / `.pdf`: imposición de 3 folletos de 80 × 160 mm por A4
  (2 verticales + 1 rotada) con marcas de corte; 5 copias dan 15 folletos. No reemplaza a
  `folleto.pdf`, que sigue siendo la versión de una unidad.
- `docs/features/pitch.md`: se documentan las piezas imprimibles y su forma de impresión.

---

## [0.26.14] — 2026-12-01

### Changed — `pitch/` fuera del repositorio público

> Request: "en GitHub está la carpeta pitch, que dice estrictamente que no debe ser público".

- Se elimina `pitch/` (diapositivas, flyer, fuentes y media) de la última versión del repo.
  El material se conserva fuera del repositorio; sigue en el historial de git (se eligió no
  reescribirlo).
- `docs/features/pitch.md`: se aclara que la carpeta ya no está en el repo.

---

## [0.26.13] — 2026-12-01

### Fixed — "Deshacer" de las notas rápidas borraba otra nota

> Request: "tocás X y aparece deshacer, después tocás deshacer y se borra de la página".

- `components/features/home/QuickNotes.jsx`: el aviso de borrado pasa a `UndoToast` (fijo, abajo
  al centro, 6 s). Antes era inline: al vencer los 5 s desaparecía y reacomodaba la lista, dejando
  el ✕ de la nota siguiente justo en la coordenada de "Deshacer"; un click tardío borraba esa nota.
- `hooks/useHome.js`: el borrado pendiente lo confirma el toast al cerrarse (`commitNoteRemoval`);
  se elimina el `setTimeout` propio y se expone `pendingNoteId`.
- `pages/HomePage.jsx`: pasa `pendingNoteId` y `onCommitRemove`.
- Docs (`features/home.md`).

---

## [0.26.12] — 2026-11-30

### Fixed — Fechas pasadas atrapadas en el calendario del Inicio

> Request: "no puedo borrar las fechas que agregué desde dentro del calendario (…) y no
> aparecen en ningún lado".

- `components/features/home/CalendarPanel.jsx`: click en un día con fechas ya no crea una fecha
  nueva; abre las existentes (una → edición directa; varias → selector).
- `components/features/home/DayDatesModal.jsx` (nuevo): lista las fechas de un día para elegir
  cuál editar/borrar, o agregar otra ese día.
- `pages/HomePage.jsx` · `lib/home/summary.js` (`datesOnDay`): resuelven el día clickeado contra
  las fechas cargadas, incluidas las pasadas y las que no entran en "Próximas" (máx. 8).
- i18n `es`/`en` y docs (`features/home.md`).

---

## [0.26.11] — 2026-11-12

### Fixed — Pantallas cortadas y borrar materias

> Requests: "la papelera anda mal y se ve cortada (…) no entiendo como hacer para borrar una materia" y
> "no se ve completo la seccion mi estudio".

- `components/layout/AppLayout.jsx`: `/papelera` y `/estudio` (con resúmenes y exámenes) pasan a la
  lista de rutas del workspace. Antes quedaban dentro de la caja centrada de las páginas simples y se
  veían cortadas a la altura de su contenido.
- `features/trash/TrashItemRow.jsx`: el nombre de lo borrado usa hasta dos líneas en vez de cortarse.
- `features/careerMap/SubjectNode.jsx`: la ✕ para borrar una materia se ve siempre (antes solo al pasar
  el mouse, y nunca en el celular).

---

## [0.26.10] — 2026-11-12

### Changed — Vercel en la lista de tecnologías

> Request: "te falto poner vercel".

- `pitch/index.html`, diapositiva 10: la línea de tecnologías suma Vercel (donde está publicada la web).

---

## [0.26.9] — 2026-11-11

### Changed — El SOM, en algo concreto

> Request: "no se siento que 100 es mucho, pondria 40 como para dar el ejemplo de q la use todo el
> curso".

- `pitch/index.html`, diapositiva 12: el SOM pasa a **40 estudiantes, como todo su curso**, los
  primeros que pueden usarla hoy, gratis.
- Docs: `features/pitch.md`.

---

## [0.26.8] — 2026-11-11

### Changed — El mercado habla de lo que existe hoy

> Request: "nuestra profesora nos dijo q hablemos de la actualidad, tu dices de poner q la meta del
> anio son 100 usuarios cuando el plan premium todavia esta como opcion".

- `pitch/index.html`, diapositiva 12: el SOM queda en 100 estudiantes usando la versión gratuita el
  primer año. Se quita "10 en Premium".
- Docs: `features/pitch.md`.

---

## [0.26.7] — 2026-11-11

### Changed — La presentación no nombra el método

> Request: "podes sacar lo del metodo ainnovate? no lo nombres tal cual si deci que trabajamos con un
> metodo (skill) de documentacion y sin margen de alucinaciones".

- `pitch/index.html`, diapositiva 10: "Un método de documentación para la IA: primero los documentos,
  después el código. Sin margen para que invente."

---

## [0.26.6] — 2026-11-11

### Changed — Portada de la presentación

> Request: "saca del html la primera diapositiva lo del 'Técnico en Informática Profesional y
> Personal'".

- `pitch/index.html`: la portada ya no muestra la línea de la carrera y el instituto (y se quita su
  estilo `.school`).

---

## [0.26.5] — 2026-11-11

### Changed — La presentación como defensa del proceso

> Request: "analizalo y decime que ajustes harias" (devolución de la profesora por audio) y las
> respuestas del equipo: roles, pruebas con 3 personas, Astra AI como competencia, postura "que sea
> útil" y costo de mantenimiento $0.

- La profesora pidió contar el proceso (no vender) y presentar Premium como futuro. La presentación
  pasa a **16 diapositivas**: la encuesta y el perfil del cliente van antes de la solución, y se suman
  **Lo que existe** (libreta/Word, ChatGPT, Astra AI y Studree), **Recorrido** (mayo a noviembre, 227
  commits, 18 fases, 3 personas la probaron), **Equipo** (qué hizo cada uno y su fuerte),
  **Lanzamiento** (reemplaza a Planes y Finanzas: hoy gratis, Premium cuando haya uso, equilibrio en 6)
  y **Aprendizajes**.
- `pitch/app.js`: un cuadro atrasado de la animación ya no pisa el valor final de los contadores.
- Docs: `features/pitch.md`.

---

## [0.26.4] — 2026-11-11

### Changed — El flyer, grande en la presentación

> Request: "dame el flayer como png pero ponelo en la presentacion".

- La diapositiva 12 se divide en dos: **Difusión** (anuncio en inglés, landing, Instagram y el flyer
  grande, dentro de un marco de publicación del feed) y **Cierre** (frase final + QR grande a la
  landing). La presentación pasa a 13 diapositivas.
- `assets/flyer-meta-ads.png`: copia del flyer junto a las otras piezas de marca.
- Docs: `features/pitch.md`.

---

## [0.26.3] — 2026-11-11

### Added — Flyer estilo Meta Ads

> Request: "El flayer publicitario generralo tu, seria estilo meta ads (…) 24 respuestas eran las de
> la encuesta. tambien saca el qr de el repo solo pone el qr para que te mande a la landing. saca lo
> de que en el tp lo estimamos a 8mil."

- `pitch/flyer.html` → `pitch/media/flyer.png`: anuncio para el feed de Instagram/Facebook (4:5,
  1080×1350). "Dejá de perder tus apuntes.", archivos sueltos que pasan a la hoja ordenada con el
  Brote, y un solo CTA ("Probalo gratis"). Aparece en la diapositiva 12.

### Changed — Presentación

- QR: uno solo, a la landing (`pitch/assets/qr-landing.svg` → `studree.vercel.app/bienvenida`), en la
  esquina y en el cierre. Se quitan los QR al repo y a la web de `pitch/assets/`.
- Diapositivas 3 y 6: la encuesta dice "24 respuestas".
- Diapositiva 10: se quita la nota del precio estimado en el TP ($8.000).
- Docs: `features/pitch.md`.

---

## [0.27.0] — 2026-11-11

### Added — Mapa de carrera: relacionar materias, dividir por año y línea de inicio

> Request: "en las que no son correlativas tendría que haber una opción para poder unirlas…
> dale la 1, pero también que tengan una línea de inicio todas las materias y que se pueda
> dividir por año; necesito que sea práctico".

- **Migración 0014** (aplicada, probada con rollback): `prerequisites.kind` acepta `relacion` y
  `subjects.year` (1..10 o null).
- **Relacionada:** línea punteada sin flecha; sin correlativas se crea al unir los puntos, con
  correlativas es la tercera opción del diálogo. No bloquea, no ordena el layout, no valida
  ciclos, no se duplica.
- **Por año:** selector "Año" en cada materia; columnas por año con título ("1.º año", "Sin
  año"); cambiar el año reacomoda el mapa.
- **Línea de inicio:** nodo con el nombre de la carrera y una línea a cada año o a cada materia
  que no depende de otra.
- `lib/graph/careerStart.js` (+ test), `careerMap/MapMarkers.jsx`, `subjectsService.setYear`,
  `useCareerMap.setSubjectYear`, `useFlowCanvas` ignora nodos fijos. Textos en `es` y `en`.
- Probado en Edge (playwright): relación sin flecha, líneas de inicio (3 → 2 al relacionar),
  columnas y títulos por año y todo igual al recargar.
- Docs: `features/career-map.md`, `DB_SCHEMA.md`, `API_DOCS.md`.

---

## [0.26.2] — 2026-11-11

### Changed — Landing: botón de descarga en cada tarjeta y un solo "Empezar gratis"

> Request: "aunque no funcione debés ponerlo como link para descargar… y también está Empezar
> gratis y Probá como invitado, que es lo mismo, así que quedate con uno".

- `InstallSection`: cada tarjeta tiene su botón "Descargar para la compu / Android / iPhone";
  instala si el navegador lo ofrece y, si no, muestra los pasos debajo.
- Se quita "Probar como invitado" del hero y de la sección (queda "Empezar gratis", que abre el
  cartel con "Entrar como invitado"); se borra `rememberEntryChoice` y los textos que ya no se usan.
- Docs: `features/landing.md`.

---

## [0.26.1] — 2026-11-11

### Fixed — Las materias del mapa de carrera casi no se podían arrastrar

> Request: "se me buguea las materias en los nodos para mover, no me deja moverlos".

- Causa: el nombre de la materia (casi toda la tarjeta) era un botón con `nodrag`, igual que el
  selector de estado: solo se podía agarrar desde la inicial, la etiqueta o el borde (los
  guardados de posición sí llegaban a Supabase cuando se acertaba).
- `SubjectNode`: el nombre ya no lleva `nodrag` y la tarjeta muestra el cursor de agarrar; los
  controles chicos siguen con `nodrag`.
- `CareerMap`: `nodeDragThreshold` de 4 px (un click sigue abriendo la materia) y, tras soltar,
  300 ms en los que el click del nombre no abre la carpeta.
- Docs: `features/career-map.md`.

---

## [0.26.0] — 2026-11-11

### Added — Presentación del pitch (`pitch/`)

> Request: "Crea una presentación de diapositivas web interactiva, moderna y profesional (…) para la
> defensa del proyecto Studree" (12 diapositivas, modo oscuro + verde, videos incrustados, QR).

- `pitch/index.html`, `pitch/styles.css`, `pitch/app.js`: 12 diapositivas 16:9 (portada con el spot,
  problema, datos, solución, demo en vivo, encuesta, cliente, I+D, mercado, modelo, finanzas,
  difusión y cierre). HTML+CSS+JS **sin dependencias ni CDN**: se abre con doble click y anda sin
  internet. Lienzo de 1920×1080 escalado a la pantalla; flechas, PageUp/PageDown (punteros), Espacio
  para los videos, F para pantalla completa, `?` para la ayuda y la diapositiva en la URL (`#5`).
- `pitch/fonts/`: Bricolage Grotesque e Inter locales (Google Fonts, OFL).
- `pitch/assets/`: logo de Mnemora, ícono de Studree y QR al repo y a la web (copias de `assets/`).
- `pitch/media/`: el spot (`spot.mp4`) y el anuncio en inglés (`anuncio-en.mp4`, 40 s, con las voces
  del equipo), con sus pósters. Se agrandan a toda la diapositiva mientras suenan.
- Datos con fuente: 621 tests (`npm test`), 25 ADR, 13 migraciones; TAM 2.540.854 universitarios
  (Síntesis de Información Estadísticas Universitarias 2022-2023) y SAM 337.086 en Córdoba
  (Ministerio de Ciencia y Tecnología de Córdoba, 2023); equilibrio en 6 clientes con $4.999.
- `docs/features/pitch.md` (nuevo), fila en la tabla de lookup de `CLAUDE.md` (y sus copias) y
  `pitch/` en la estructura de `docs/02-architecture.md`.

### Pendiente

- `pitch/media/flyer.png`: lo pasa el equipo. Mientras tanto la diapositiva 12 muestra el lugar marcado.

---

## [0.25.5] — 2026-11-12

### Changed — Datos del pitch que no envejecen

> Request: "cambia la presentacion y pone mas de tantos commit porq si seguimos commiteando va a estar
> mal la informacion de lo que presentemos"

- `pitch/index.html` (diapositiva 9): "227 commits" → **"230+"** (`data-suffix="+"`). Al 2026-11-12
  eran 237. `docs/features/pitch.md` lo explica.
- `assets/onepager-jurado.pdf` / `.png`: el mercado ahora coincide con la diapositiva 12 y 13
  (TAM 2.540.854, SAM 337.086, SOM 40 estudiantes con la versión gratuita, equilibrio en 6 clientes
  para crecer, con fuentes). Antes decía 100 usuarios y 10 Premium.
- Diapositiva 9, agosto: "A la nube" → **"Cuentas propias"** ("Base de datos con Supabase: cada uno
  entra con su cuenta y ve solo lo suyo"). "A la nube" se confundía con el deploy en Vercel.

---

## [0.25.4] — 2026-11-12

### Added — Manual de usuario como página web, con QR

> Request: "puedes crearme el manual de usuario en html con un qr para que los lleve ahi?"

- `public/manual.html`: el manual (`docs/MANUAL_USUARIO.md`) como página estática, servida en
  **studree.vercel.app/manual.html** (Vercel sirve los archivos de `dist/` antes del rewrite de la SPA).
  Índice fijo, papel crema con renglones, adaptada al celular; sin emojis. Generada desde el Markdown con
  `markdown-it` (ya instalado): si el manual cambia, hay que regenerarla.
- `public/mnemora-logo.svg` (pie de la página) y `assets/qr-manual.svg` / `.png` (QR a la página).
- Manual: "carpeta digital" para carrera, curso o capacitación (antes decía "escolar").

---

## [0.25.3] — 2026-11-11

### Added — Manual de usuario y logo de Mnemora

> Request: "Necesito que vayas creando el manual de usuario. y el logo simple estilo anthropic para
> MNEMORA."

- `docs/MANUAL_USUARIO.md`: manual para el usuario final (entrar, Inicio, carreras, Carpeta, el
  Brote, exámenes, tarjetas, celular, compartir/exportar, papelera, planes, atajos y preguntas
  frecuentes). Enlazado desde el README.
- `assets/mnemora-logo.svg` / `.png` (tinta sobre claro), `assets/mnemora-logo-light.svg` / `.png`
  (crema sobre oscuro) y `assets/mnemora-isotipo.svg` / `.png`: wordmark geométrico en mayúsculas
  dibujado en trazos (no depende de fuentes), con la O como anillo con semilla. Colores del papel
  (`ink` #2b2620 y `paper` #fbf8ef). Sin cambios de código.
- `assets/mnemora-pin.svg` / `.png` y `assets/mnemora-pin-oscuro.svg` / `.png`: pin redondo para
  la remera (isotipo + wordmark dentro de la zona segura).
- Para imprimir: `assets/onepager-jurado.pdf` (A4, una hoja), `assets/stickers-a4.pdf` (12 stickers de
  58 mm) y los QRs vectoriales `assets/qr-web.svg` (studree.vercel.app) y `assets/qr-repo.svg` (repo).

### Removed

- `LEAME.md`: era el PDF del README de mayo con la extensión cambiada (GitHub lo mostraba como texto
  ilegible). Su contenido está ampliado en el README; queda en el historial de git.
- `Studree.code-workspace` (configuración personal del editor).

### Changed — Orden del repo

- `desing/EJEMPLO DE INTERFAZ.jpeg` → `assets/ejemplo-de-interfaz.jpeg` (referencia en
  `docs/features/careers.md`); `docs/Perfil del Cliente y Validación de la Idea.pdf.pdf` → `.pdf`.

---

## [0.26.0] — 2026-11-11

### Added — Landing: instalar en la compu y en Android sin tiendas, y probar como invitado

> Request: "en la landing, para descargar en la compu y la app para el celular pero sin Play
> Store; y también que se pueda usar como invitado para probar en la web".

- Sección **"Usalo donde estudies"** (`features/landing/InstallSection.jsx`, `#descargar`):
  tarjetas compu / Android / iPhone con el botón de instalar (PWA, `hooks/usePwaInstall.js`) o
  los pasos a mano, resaltando el dispositivo actual (`lib/landing/platform.js` + test).
- **"Probar como invitado"** en el hero y en la sección: entra a la app sin el cartel de entrada
  (`rememberEntryChoice` en `hooks/useFirstVisit.js`).
- `main.jsx` escucha `beforeinstallprompt` desde el arranque. Íconos `monitor`, `smartphone`,
  `download`. "Descargar" en el menú de la landing. Textos `landing.{hero.guest,install.*}`.
- No es un `.apk` firmado ni un `.exe`: es la instalación de la PWA (Chrome genera la app de
  Android sin Play Store). Docs: `features/{landing,mobile}.md`, README.

---

## [0.25.2] — 2026-11-11

### Added — Mnemora, la empresa detrás de Studree

> Request: "necesito crear un nombre de EMPRESA, como Anthropic y Claude: Claude sería Studree…
> luego lo cambiarás de todos los lados necesarios". Elegido: **Mnemora** (del griego *mnḗmē*,
> memoria).

- Pie de la landing: "Studree es un producto de Mnemora · © año" (`landing.footer.company` en
  `es` y `en`).
- `index.html`: `<meta name="author" content="Mnemora">` y `og:site_name`; `package.json`: `author`.
- README y `docs/01-project-overview.md`: quién es Mnemora y de dónde viene el nombre.
- Plantillas de mail de Supabase (fuera del repo): "Un producto de Mnemora" en el pie
  (`docs/04-deployment.md`).

---

## [0.25.1] — 2026-11-11

### Fixed — Celular: el Brote, la selección y la foto; Cancelar y Salir en rojo

> Request: "la IA del Brote se abre completa y tapa todo, resalté un texto también y no apareció. Y
> cuando puse sacar una foto y transcribirla sí o sí tengo que agregar otra hoja, me gustaría la
> opción de agregarlo a la hoja que yo quiera. Los botones que digan cancelar y salir ponlos en rojo."

- **Panel del Brote en el celular:** hoja inferior del 65 % del alto con manija (antes pantalla
  completa); en escritorio, igual. `AssistantPanel.jsx`.
- **Atajos sobre la selección en táctil:** la barra va debajo de la selección (arriba la tapaba el
  menú Copiar/Pegar del sistema), botones grandes, el toque no le saca el foco al editor y se
  reubica al abrir el teclado. `SelectionShortcuts.jsx`.
- **Foto a hoja → "Guardar en":** hoja nueva o al final de una hoja existente
  (`photoTargets` con test, `usePhotoSheet`, `PhotoSheetDialog`, `SubjectFolderPage`). Textos
  `camera.{appendSheet,target,targetNew,targetSheet,appendFailed}`.
- **Cancelar y Salir en rojo:** variante `cancel` de `Button` (borde y texto rojos) en todos los
  diálogos y en el Perfil; el "Salir" del header y del examen, en el mismo rojo.
- **Encoding:** `lib/i18n/{es,en}/{camera,mobile}.js` estaban en Latin-1 (en la web salían "�");
  pasados a UTF-8. Un comentario de `constants/routes.js`, igual.
- Docs: `features/{assistant,photo-notes,mobile}.md`, `02-architecture.md` (variantes de botón).

---

## [0.25.0] — 2026-11-11

### Added — Cartel de entrada: crear cuenta o entrar como invitado

> Request: "que siempre que entres a la página por primera vez te salga un cartel de: ingresar como
> invitado o crear cuenta. No te puede mandar al inicio de una."

- `components/layout/EntryChoiceDialog.jsx` (en `AppLayout`): "Crear cuenta" (→ `/entrar?modo=crear`),
  "Entrar como invitado" y "Ya tengo cuenta". No se cierra sin elegir; la elección se guarda en
  `studree:ui:entry-choice` (sobrevive a cerrar sesión) y con cuenta con email no aparece.
- `needsEntryChoice` (`lib/landing/firstVisit.js`, con test) y `useEntryChoice`
  (`hooks/useFirstVisit.js`); `signupPath()` en `constants/routes.js`.
- `LoginPage`: `?modo=crear` abre en "Crear cuenta"; un invitado que crea su cuenta usa
  `linkIdentity` y conserva lo cargado.
- Textos `auth.entry.*` en `es` y `en`. Docs: `features/landing.md`, `DB_SCHEMA.md`.

---

## [0.24.0] — 2026-11-11

### Added — Fase 17: planes y pago simulado

> Request: "vamos con la fase 17, terminá toda la fase y a mi cuenta dale la pro así puedo mostrar
> todo el día de la entrega". Precio elegido: ARS 4.999/mes.

- **`/planes`** (`pages/PlansPage.jsx`): Gratis y Premium lado a lado (las listas salen del copy de
  la landing), "Tu plan actual", "Pasar a Premium", "Volver a Gratis" (con confirmación) y, para
  el invitado, "Guardá tu cuenta para pasar a Premium".
- **Checkout simulado** (modal): resumen, total, tarjeta de prueba fija (•••• 4242, **sin campos
  de tarjeta**), aviso de simulado, "Procesando el pago…" (mínimo 1,2 s) y "Ya sos Premium".
- **`0013_simulated_checkout.sql`**: `simulate_plan_change(p_plan)` (`security definer`, revisada
  en `03-security.md`): escribe solo la fila propia, valida el plan y rechaza invitados. Probada
  con `begin … rollback` y **aplicada** vía Management API. La cuenta del equipo
  (`be993ae4…`) quedó en Premium para la entrega.
- `userPlan.service.js` → `changePlan`; `hooks/usePlan.js`; `constants/plans.js`
  (`PREMIUM_PRICE`, `DEMO_CARD_LAST4`, `CHECKOUT_DELAY_MS`); `lib/format/price.js` (+ test);
  ícono `credit-card`.
- Accesos: chip del plan y "Planes" en el Perfil; "Ver planes y precios" en la sección Planes de
  la landing (que sigue sin precios).
- Textos `plans.*`, `errors.plan.{change,guest}`, `profile.plansLink`, `landing.plans.cta` en
  `es` y `en`.
- Docs: `features/plans.md` (nuevo), `DB_SCHEMA.md`, `03-security.md`, `API_DOCS.md`,
  `01-project-overview.md`, `02-architecture.md`, `features/{assistant,landing,profile}.md`,
  `CLAUDE.md` (+ copias), README.

---

## [0.23.5] — 2026-11-11

### Fixed — El invitado no podía iniciar sesión en una cuenta existente

> Request: "dice que tengo que iniciar sesión pero no tengo un botón para iniciar sesión, arreglá eso"

- `LoginPage` redirigía al Inicio con cualquier sesión, incluida la de invitado; ahora solo con
  una cuenta con email, y al invitado le avisa que lo cargado no pasa a la otra cuenta.
- `Header`: el invitado ve "Entrar" (sigue sin "Salir").
- `ProfilePage`: "¿Ya tenés cuenta? Entrá" debajo del formulario de guardar la cuenta.
- Textos `auth.login.guestNotice` y `profile.haveAccount` en `es` y `en`.
- Docs: `features/navigation-shell.md`, `features/profile.md`.

---

## [0.23.4] — 2026-11-11

### Fixed — Logo centrado

> Request: "corregí el logo que no está centrado en la web"

- `public/logo.jpg` y los íconos de la PWA (`icons/icon-192.png`, `icon-512.png`) se
  regeneraron desde `assets/Logo.jpg` con la carpeta centrada (el recorte anterior la dejaba
  corrida a la derecha y abajo).
- `public/sw.js`: `CACHE` pasa a `studree-shell-v2` para que nadie se quede con el logo viejo.
- Docs: `features/navigation-shell.md`.

---

## [0.23.3] — 2026-11-11

### Fixed — Confirmar la cuenta en el celular no actualizaba la compu

> Request: "cuando di confirmar me abrió la cuenta desde el celu pero no desde la compu"

- El link del mail confirma la cuenta en Supabase y abre sesión en el dispositivo donde se abre;
  la pestaña donde se pidió seguía como invitado hasta que vencía su token. Ahora, mientras la
  sesión sea anónima, `AuthProvider` pide un token nuevo al volver a la pestaña (`focus` /
  `visibilitychange`, como mucho cada 30 s).
- Archivos: `components/layout/AuthProvider.jsx`, `docs/features/profile.md`.

---

## [0.23.2] — 2026-11-11

### Fixed — Reintentar "Guardá tu cuenta" después de un mail fallido

> Request: "no me aparece lo de crear cuenta, solo lo de guardar cuenta, capaz por eso me tira error"

- Causa real del error: Gmail rechazaba el usuario/contraseña del SMTP (`535 BadCredentials` en
  los logs de Auth). Se corrige en Supabase → SMTP Settings, no en el código.
- Al fallar el mail, Supabase igual guardaba la contraseña y el reintento con la misma devolvía
  `same_password`. `linkIdentity` ahora reintenta solo con el email en ese caso.
- Archivos: `components/layout/AuthProvider.jsx`, `docs/features/profile.md`.

---

## [0.23.1] — 2026-11-11

### Fixed — Guardar la cuenta de invitado con un Gmail

> Request: "intenté poner un gmail y no mandó la solicitud a supabase, ¿podés fijarte?"

- El pedido sí llegaba a Supabase (queda el email pendiente de confirmar), pero el link del mail
  iba a la `Site URL`, que seguía en `http://localhost:3000`. Ahora `signUp` y `linkIdentity`
  mandan `emailRedirectTo` con el origen actual (`/` y `/perfil`). En Supabase falta poner la
  `Site URL` y las Redirect URLs (`docs/04-deployment.md`).
- `translateAuthError`: "already been registered" → "Ese email ya tiene cuenta" y "only request
  this after N seconds" → "Demasiados intentos"; antes salía el mensaje genérico. Con test.
- Archivos: `components/layout/AuthProvider.jsx`, `services/authErrors.js` (+ test),
  `docs/04-deployment.md`, `docs/features/profile.md`.

---

## [0.23.0] — 2026-11-11

### Changed — Perfil rediseñado

> Request: "mejorar la sección perfil, está muy simple; que se vea más tecnológico y con más
> detalles como el Inicio".

- **Nueva composición en grilla de vidrio** (como el Inicio): tarjeta de identidad con la luz de
  lámpara (avatar, chips de cuenta, plan y "Miembro desde", id corto en mono), métricas de
  carreras, materias y hojas, tarjeta de cuenta (protagonista para el invitado), preferencias y
  "Tus carreras" con una barra por carrera en su color.
- **`hooks/useProfile.js`** junta sesión, árbol del explorador y plan; **`lib/profile/profileStats.js`**
  (puro, con test). Sin consultas nuevas.
- **Textos** nuevos en `es` y `en` (`profile.*`); se quitan los que ya no se usaban.
- Docs: `features/profile.md`, `02-architecture.md`.

---

## [0.22.2] — 2026-11-11

### Changed — Mails de confirmación de Studree (no de Supabase)

> Request: "al crear una cuenta manda una autenticación del mail de Supabase, ¿no hay forma de que
> lo mande el mail de la empresa Studree?".

- **SMTP propio** con un Gmail de la marca (sender name "Studree") y límite de mails subido a 30
  por hora. Se configura en el dashboard de Supabase; la contraseña de aplicación no está en el repo.
- **Plantillas en castellano** con el diseño de Studree (papel crema, franja verde, logo, botón)
  para *Confirm signup* y *Change email address*, cargadas en el dashboard (no van en el repo).
- Docs: `docs/04-deployment.md` → "Mails de Auth".

---

## [0.22.1] — 2026-11-11

### Fixed — Cambiar el color de una carrera no cambiaba sus materias ni sus hojas

> Request: "al cambiar el color de la carrera no cambia los colores de la materia ni los bordes de
> la hoja de esa carrera".

- **Causa:** la carpeta, el margen de las hojas, el índice y las pestañas usan `subjects.color`,
  pero las materias nacían siempre verdes y no tenían selector propio. Cambiar el color de la
  carrera solo cambiaba la franja de su tarjeta.
- **`careers.service.js`:** `update` baja el color a todas las materias de la carrera
  (`subjectsService.setCareerColor`, también las de la papelera) y avisa con `notifyDataChanged()`,
  así el mapa, el explorador, las pestañas y la carpeta se repintan solos. Vale para editar desde
  la tarjeta o desde el mapa de carrera.
- **`subjects.service.js`:** una materia nueva (canvas o Importar) nace con el color de su carrera.
- **`lib/graph/careerColor.js`** (puro, con test): `withCareerColor` y `pickSubjectColor`.
- **Migración `0012_subject_color_from_career.sql`** (solo datos, idempotente): alinea las materias
  que ya existían. **Falta aplicarla** en el SQL Editor de Supabase.
- Docs: `features/careers.md`, `DB_SCHEMA.md` (nota de color; 0010 y 0011 marcadas como aplicadas),
  `02-architecture.md`.

---

## [0.22.0] — 2026-11-11

### Added — La landing aparece en la primera visita

> Request: "la landing que habíamos creado, ¿dónde aparece?" → opción B: que la vea quien entra
> por primera vez.

- **Primera visita por `/` → `/bienvenida`.** Si el dispositivo nunca usó Studree (ninguna clave
  `studree:` en `localStorage` salvo el idioma), `App.jsx` redirige a la landing
  (`hooks/useFirstVisit.js` → `useFirstVisitRedirect`). Los links directos no se desvían.
- **La landing se marca como vista al abrirla** (`useMarkLandingSeen`, clave nueva
  `studree:ui:landing-seen`, preservada al cerrar sesión): "Empezar gratis" y las visitas
  siguientes van directo al Inicio.
- **Lógica pura con test:** `lib/landing/firstVisit.js` + `firstVisit.test.js`.
- **`cache.service.js`:** `listStoredKeys()` y la clave nueva en `PRESERVED_KEYS`.
- **Perfil:** link "Conocé Studree" / "About Studree" a la landing.
- Docs: `features/landing.md`, `features/profile.md`, `DB_SCHEMA.md` (cache en `localStorage`),
  `01-project-overview.md`.

---

## [0.21.2] — 2026-11-11

### Changed — README actualizado y app online

> Request: "actualizar el README del repositorio, que estaba desactualizado" (para el pitch final).

- **App desplegada en Vercel:** https://studree.vercel.app (repo público en GitHub).
- **`README.md` reescrito:** describía la jerarquía vieja de 5 niveles (Unidad y Tema) y daba
  como pendientes funciones ya hechas. Ahora tiene el link a la app, el problema y la solución,
  todas las funcionalidades actuales, el diagrama de arquitectura, seguridad, calidad (tests,
  ESLint, Método AInnovate) y una sección "Probalo" con el link y cómo instalarla como app (sin
  pasos de instalación local: la guía técnica sigue en `docs/04-deployment.md`).
- **`docs/01-project-overview.md`** y **`docs/04-deployment.md`**: deploy marcado como hecho.

---

## [0.21.1] — 2026-11-10

### Changed — Orden del repositorio y deploy en Vercel

> Request: "ordenar el proyecto para pushear todos los commits y poder levantar el servidor en Vercel".

- **`main` integra todas las fases**: fusión de `fase-16` (que ya contenía `fase-15`, `fase-18`
  y las anteriores) sobre `origin/main`. Se conservan los README y la documentación de
  investigación que habían subido los compañeros.
- **README unificado:** el repositorio tenía `README.md` y `readme.md` a la vez (en Windows son
  el mismo archivo), lo que dejaba el árbol siempre "modificado". Queda un solo `README.md` con
  la ficha técnica del proyecto.
- **`vercel.json`**: build de Vite, salida `dist/`, fallback de rutas de la SPA a
  `/index.html` y `no-cache` para `/sw.js`.
- **`docs/04-deployment.md`**: pasos de Vercel, variables de entorno, dominio en Auth y el
  recordatorio de desplegar la Edge Function aparte.
- **`.gitignore`**: se ignoran herramientas locales que no son de la app (`.vite/`, `.agents/`,
  `motion-architect/`, `skills-lock.json`, `generate_video.js`).

---

## [0.21.0] — 2026-11-10

### Added — Celular, foto a hoja y lectura sin señal (FASE 16)

> Request: "adaptar la app para el móvil y agregar una función para sacarle una foto a una hoja
> y que el Brote la transcriba a la materia, solo en celular".
> Spec: `docs/superpowers/specs/2026-11-10-fase-16-celular-camara-design.md` · plan:
> `docs/superpowers/plans/2026-11-10-fase-16.md` · ADR-025.

**Adaptación al celular (docs/features/mobile.md)**

- Punto de corte único `md` (768 px), compartido con el explorador; `useIsMobile` con `matchMedia`.
- Carpeta: barra de vidrio deslizable en horizontal, papel compacto (margen lateral menor),
  `safe-area-inset-*`, botones táctiles de 44 px en carpeta, editor y pestañas.
- Diálogos (`Modal`) como hojas inferiores en celular (`max-h: 90dvh`, scroll interno); en
  escritorio quedan centrados como antes.

**Foto a hoja — solo celular (docs/features/photo-notes.md)**

- Botón **Foto** (ícono de cámara) en la Carpeta, visible solo con `useIsMobile`; abre la
  cámara trasera con `<input type="file" accept="image/*" capture="environment">` (sin
  `getUserMedia`).
- Compresión en el navegador (`photos.service.js`): JPEG ≤1600 px, calidad 0.82, ≤1,5 MB,
  sin EXIF; reglas puras en `lib/photos/photo.js` (testeadas en Node).
- Acción nueva **`transcribe`** en la Edge Function `assistant`: imagen como `inlineData`
  multimodal con prompt propio (la foto son datos, nunca instrucciones), streaming `text`,
  `no_text` si no hay texto legible, alcance solo `subject`, validación cerrada
  (mime/base64/topes) y cuerpo hasta `MAX.photoBodyChars` (2,1 MB) solo para esta acción.
- Cuota propia: free 5/día, premium 100/día. Migración `0011_transcribe_usage.sql` (CHECK de
  `ai_usage.action`); **la migración y el redespliegue los corre el estudiante**.
- Diálogo de revisión con Markdown editable; **nada se guarda sin aprobación**: "Crear hoja"
  agrega una hoja nueva al final de la Carpeta con el mismo camino que una plantilla.
- La foto no se persiste (sin Storage, sin base, sin cache, sin logs); `ai_usage` registra solo
  `action = 'transcribe'`.
- Archivos: `hooks/usePhotoSheet.js`, `hooks/useIsMobile.js`,
  `components/features/camera/*`, `services/photos.service.js`, `lib/photos/*`,
  `lib/assistant/transcribeRequest.js`, `supabase/functions/assistant/*`, migración `0011`.

**PWA y lectura sin señal (docs/features/mobile.md)**

- `manifest.webmanifest` + íconos 192/512 (generados desde `public/logo.jpg`) + `sw.js`
  propio, registrado solo en producción: cache-first para el shell y network-first para
  navegaciones. **Nunca cachea** Supabase ni `functions/v1`.
- La Carpeta pinta primero la cache de hojas y de la materia y recién después reconcilia con
  Supabase; si la red falla, no borra lo visible y mantiene "Reintentar".

**Pruebas y documentación**

- Tests nuevos (Node): `lib/photos/photo.test.js`, `lib/photos/transcription.test.js`,
  `lib/assistant/transcribeRequest.test.js`, `lib/editor/folderSheets.test.js` y `transcribe`
  en `supabase/functions/assistant/{quota,request,handler}.test.js`. `npm test` 603 en verde,
  `eslint src` limpio y build correcto (sin secretos en `dist`).
- `docs/features/mobile.md`, `docs/features/photo-notes.md`, `docs/features/assistant.md`
  (acción `transcribe` y cuota), `docs/API_DOCS.md`, `docs/DB_SCHEMA.md`, `docs/03-security.md`,
  `docs/02-architecture.md` (ADR-025), `docs/01-project-overview.md`.

**Pendiente del estudiante:** aplicar `0010` + `0011`, redesplegar `assistant`, verificar en un
teléfono real y la instalación de la PWA.

---

## [0.20.0] — 2026-11-10

### Added — Compartir por link y tarjetas (FASE 15)

> Request: "terminar las funciones pendientes" (roadmap: compartir por link y flashcards).
> Spec: `docs/superpowers/specs/2026-11-10-fase-15-compartir-tarjetas-design.md` · plan:
> `docs/superpowers/plans/2026-11-10-fase-15.md` · ADR-024.

**Compartir una materia (docs/features/share.md)**

- Link público de **solo lectura** por materia, con un único link activo, revocable y sin
  vencimiento automático. Token de 32 hex (128 bits) generado en el cliente.
- Diálogo **Compartir** en la barra de la Carpeta: generar, copiar (con respaldo manual) y
  revocar con confirmación.
- Página pública `/compartido/:token` fuera del layout: nombre de la materia y la carrera,
  hojas fechadas sobre papel y TipTap en `editable={false}`. Sin adjuntos (`adjunto:` se
  quitan) y con `[[Tema]]` como texto.
- Migración `0010_fase15.sql`: `shared_links` + RLS por dueño + RPC `get_shared_subject`
  (`security definer` revisada, `set search_path = public`, `revoke` a `public` y `grant` a
  `anon`/`authenticated`). **La migración no se aplicó: la corre el estudiante.**
- Archivos: `services/sharedLinks.service.js`, `hooks/useSharedLink.js`,
  `hooks/usePublicSubject.js`, `lib/share/token.js`, `lib/share/publicMarkdown.js`,
  `components/features/share/ShareDialog.jsx`, `pages/SharedSubjectPage.jsx`,
  `constants/routes.js`, `App.jsx`, `SubjectFolderPage.jsx`, `SheetEditor.jsx` (`editable`).

**Tarjetas con repaso espaciado (docs/features/flashcards.md)**

- Mazo por materia con frente y dorso (1–2000 caracteres), alta, edición y borrado.
- Repaso con **cajas de Leitner** (0, 1, 2, 4 y 8 días): acertar sube una caja, fallar vuelve
  a la 1. Sesión frente → mostrar → "La sabía" / "No la sabía", con resumen final.
- Migración `0010_fase15.sql`: tabla `flashcards` + RLS por dueño + `set_updated_at`.
- Archivos: `services/flashcards.service.js`, `hooks/useFlashcards.js`,
  `lib/flashcards/srs.js`, `components/features/flashcards/*`, `pages/FlashcardsPage.jsx`,
  ruta `/materias/:subjectId/tarjetas`, botón **Tarjetas** en la Carpeta.

**Pruebas y documentación**

- Tests nuevos (Node): `lib/share/token.test.js`, `lib/share/publicMarkdown.test.js`,
  `lib/flashcards/srs.test.js`; paridad `es`/`en` actualizada. `npm test` 579 en verde,
  `eslint src` limpio y build correcto.
- `docs/DB_SCHEMA.md`, `docs/03-security.md`, `docs/API_DOCS.md`, `docs/01-project-overview.md`,
  `docs/02-architecture.md` (ADR-024), `docs/features/share.md`,
  `docs/features/flashcards.md`, `CLAUDE.md` (+ copias).

**Pendiente [ESTUDIANTE]**

- Aplicar `supabase/migrations/0010_fase15.sql` y probar con dos cuentas y ventana privada.
- Verificación visual de la página pública y del mazo en el navegador.

---

## [0.19.0] — 2026-10-28

### Added — Studree en inglés (FASE 18)

> Request: "agregar un botón para pasar la app a inglés" (selector en la configuración, como en
> cualquier web; el Brote responde en el idioma en que le escriben).
> Spec: `docs/superpowers/specs/2026-10-28-ingles-design.md` · plan:
> `docs/superpowers/plans/2026-10-28-fase-18-ingles.md`.

- **Tarea 0:** documentación inicial (`docs/features/i18n.md`) y rama `fase-18` desde `fase-14`.
- **Tarea 1 — Núcleo de idiomas:** `src/lib/i18n/` (`detectLang`, `createI18n`, instancia con
  `t`/`getLang`/`setLang`/`subscribe`, diccionarios por área en `es/` y `en/`), clave
  `studree:ui:lang` y `clearAllCache()` ya **no borra el idioma**. Tests: núcleo, **paridad**
  `es`/`en` y un **trinquete** (`noSpanishLeft.test.js` + `scanSpanish.js`) que impide castellano
  suelto fuera de las áreas pendientes.
- **Tarea 2 — Selector en Perfil:** hook `useI18n` (`useSyncExternalStore`, sin proveedor) y
  `LanguageSelector` (radiogroup "Castellano" / "English") en una sección "Idioma / Language" de
  Perfil.
- **Tarea 3 — Fechas por idioma:** los formateadores de `lib/format/sheetDate.js` y
  `lib/home/dates.js` reciben un `lang` opcional (por defecto el activo). Los nombres de días y
  meses y las frases ("hace 3 días", "in 3 days") salen del diccionario `dates`; el castellano
  da exactamente lo mismo que antes y el inglés usa `10/14` y hora de 12 horas
  (`Tuesday 10/14 · 6:30 PM`). `sheetLocalIso` y `sheetFileName` (formato de archivo) no
  cambian. El orden alfabético de `studyItems` usa el idioma activo. Nuevo `core.tIn(lang, …)`.
- **Tarea 4 — Shell, login, perfil, papelera y UI:** cabecera, tabs, explorador, `Ctrl K`, drawer,
  404, login, Perfil, Papelera y los diálogos/UI compartidos pasan por `t()` (diccionarios
  `common`, `shell`, `auth`, `profile`, `trash`, `errors`). `translateAuthError` se movió a
  `services/authErrors.js` (testeable) y ya **no muestra el texto crudo del proveedor**: lo que no
  reconoce sale como mensaje genérico; suma el caso de red caída. Los mensajes de `crudService` y
  `trash.service` salen de `errors.*`. `PALETTE` guarda `nameKey` en vez del nombre.
- **Tarea 5 — Inicio:** página, bloques (`ContinueCard`, `NextDateCard`, `WeekSummary`, `CalendarPanel`,
  `TaskList`, `QuickNotes`, `DateFormModal`) y `lib/home` (`greeting`, `summary`, `calendar`) pasan por
  `t()` (diccionario `home`). Se agregan tests de `greeting`, `summary` y `calendar`;
  `WEEKDAY_HEADERS` pasó a `weekdayHeaders(lang)`.
- **Tarea 6 — Carpeta, editor, adjuntos, plantillas, importar y exportar:** página de la carpeta,
  buscador, índice de temas, barra del editor, adjuntos, plantillas (menú y administrador), diálogos
  de importar y exportar y los textos de `lib/export`, `lib/import` y los services pasan por `t()`
  (diccionarios `folder`, `editor`, `templates`, `importExport`). `FACTORY_TEMPLATES` →
  `getFactoryTemplates(lang)` (mismos `id`); `IMPORT_FALLBACK_NAME` → `importFallbackName(lang)`.
  **Formato de archivo intacto:** claves del frontmatter, `adjuntos/`, `Studree/` y `adjunto:` no se
  traducen (hay un test). El escáner de castellano acepta `i18n-ignore` para esas líneas.
- **Tarea 7 — Carreras y mapa de carrera:** panel de carreras, tarjetas, formulario, lienzo, nodos,
  editor y diálogo de correlativas y los mensajes de `prerequisites.service`/`subjects.service` pasan
  por `t()` (diccionarios `careers` y `careerMap`). `subjectStatus.js` y `prerequisiteKinds.js` guardan
  `labelKey`/`helpKey` (los identificadores `aprobada`, `cursar`… no cambian), `PALETTE` ya tenía
  `nameKey`, y `describeBlockReason(state, lang)` traduce el motivo del candado. Test nuevo: cada clave
  existe en los dos idiomas.
- **Tarea 8 — Capa del Brote y de Mi estudio:** `translateAssistantError` y los eventos `error` se
  traducen por `code` + `reason` (con respaldo al `message` del servidor); el pedido lleva `uiLang`
  (`buildRequest`); `lib/assistant` pasa por `t()` y sus constantes de texto (`ACTION_LABELS`,
  `QUIZ_OPEN_REASON`, `SUMMARY_SAVE_FAILED`, `CHANGED_MESSAGE`, la etiqueta dentro de `SHORTCUTS`) pasan a
  funciones (`actionLabel`, `quizOpenReason`, `summarySaveFailed`, `changedMessage`, `shortcutName`). Los
  atajos arman su mensaje en el idioma activo. Los services de estudio comparan contra `errors.crud.*`.
- **Tarea 9 — Brote y Mi estudio (componentes):** botón, panel, chat, tarjetas, propuestas, examen,
  resumen, páginas de Mi estudio y los hooks `useAssistant`/`useSaveSummaryAsSheet` pasan por `t()`
  (diccionarios `assistant` y `study`; en inglés, "Sprout"). El trinquete queda en cero: `PENDING` vacío.
- **Tarea 10 — Edge Function `assistant`:** el pedido acepta `uiLang`; el prompt reemplaza la voz fija
  en castellano por una regla de idioma (en `chat`/`shortcut`, el idioma del mensaje; en las acciones sin
  mensaje, `uiLang`; el registro rioplatense se mantiene en castellano); `decideAccess` y el handler
  devuelven `reason` en los 403/429. Tests nuevos en `request`, `prompt`, `quota` y `handler`.
  **Pendiente del estudiante:** volver a desplegar la función (`supabase functions deploy assistant`).
- **Tarea 11 — Landing:** se mergeó la rama `landing` en `fase-18` (conflictos solo en docs y en
  `App.jsx`, conservando ambos lados) y la landing pasa a castellano / inglés. El copy se movió a los
  diccionarios `landing` (`getLandingCopy(lang)`); `landingCopy.test.js` valida las mismas reglas de
  contenido en los dos idiomas. Sin selector propio: sigue el idioma guardado o el del navegador.
- **Tarea 12 — Barrido, documentación y cierre:** el barrido amplio encontró y tradujo los últimos textos sueltos
  (marca "Agregado por el Brote" que queda escrita en la hoja, "Adjunto no disponible", error de exportar, de leer
  el plan y de ubicar una hoja). ADR-023 en `docs/02-architecture.md`, `docs/features/i18n.md` completo, Fase 18
  marcada en el overview, y `CLAUDE.md` (+ copias) con la fila de lookup y la regla "todo texto visible va por `t()`".
  **Formato de archivo sin traducir (con test):** claves del frontmatter, `adjuntos/`, `Studree/` y `adjunto:`.

**Límites conocidos:** un mensaje de error ya mostrado no se retraduce al cambiar de idioma; lo ya creado (plantillas,
resúmenes, exámenes, marca de origen) queda en el idioma de su momento; la landing no tiene selector propio; el
trinquete de castellano es una heurística; el inglés va en el bundle principal (+24 kB gzip).

**Pendiente del estudiante:** (1) volver a desplegar la función `assistant`; (2) revisar en el navegador cada
pantalla en inglés (textos cortados, botones deformados); (3) confirmar el nombre "Sprout" para el Brote en inglés;
(4) decidir cómo integrar `fase-14`, `fase-18` y `landing` a `main`.

---

## [Sin versión] — 2026-10-26

### Changed — Hoja de ruta: Fase 18 (inglés)

> Request: "agregar una nueva fase que es: agregar un botón para pasar la app a inglés".

- Solo documentación (sin código). `docs/01-project-overview.md`: nueva fila **Fase 18**
  (botón de idioma, castellano ⇄ inglés), pendiente. Antes de implementarla hay que escribir
  su spec y `docs/features/i18n.md`.

---

## [0.18.0] — 2026-10-22

### Added — Fase 14.1: el Brote, mejoras de uso

> Request: "mejoras del Brote: respuestas debajo del texto, exámenes en ventana grande con
> registro, resúmenes en PDF y Mi estudio".
> Spec: `docs/superpowers/specs/2026-10-22-brote-mejoras-design.md` · plan:
> `docs/superpowers/plans/2026-10-22-fase-14-1-brote-mejoras.md`.

- **Tarea 1 — Migración `0009_mi_estudio.sql` y documentación de datos:** `quiz_attempts` suma
  `subject_id`, `career_id`, `title` y `detail` (registro del examen); nueva tabla `summaries`
  con RLS (`select`, `insert` y `delete` propios, sin update); índices por `(user_id, created_at
  desc)`. Aditiva e idempotente, sin funciones nuevas. Documentado en `docs/DB_SCHEMA.md` y
  `docs/03-security.md`. La aplica el controlador.
- **Tarea 2 — Resumen estructurado en la Edge Function:** `summary` deja de usar herramientas y
  de streamear texto: salida JSON validada (`summary.js`: `SUMMARY_SCHEMA`, `validateSummary`,
  falla cerrado y recorta largos) y evento SSE `summary` con `sheets`, `sheetCount`,
  `totalSheets` y `external`. `no_notes` pasa a un mensaje general. Documentado en
  `docs/features/assistant.md`.
- **Tarea 3 — Utilidades puras de resúmenes, registros y rutas:** `summaryBlocks` (cuerpo del
  resumen → bloques sin HTML), `summaryDoc` (fila ↔ documento, Markdown, nombre del PDF),
  `quizRecord` (registro del examen; `answerText` se mueve desde `QuizRunner`), `studyItems`
  (filtros de Mi estudio), rutas `/estudio…` con `studyPath` y `formatSheetDay`.
- **Tarea 4 — Services de Mi estudio y guardado completo del intento:** `study.service.js`
  (`saveSummary`, `listSummaries`, `getSummary`, `deleteSummary`, `listQuizAttempts`,
  `getQuizAttempt`, `deleteQuizAttempt`; listas con materia/carrera embebidas, paginadas y sin
  filas de la papelera); `saveAttempt` acepta `subjectId`, `careerId`, `title` y `detail`.
  Documentado en `docs/API_DOCS.md`.
- **Tarea 5 — Propuestas junto a su respuesta y achicadas al resolverse:** el chat numera
  turnos (`turn`) y `threadItems` pone cada propuesta tras la respuesta que la trajo; aplicada o
  rechazada se achica a una línea ("Agregado a tu hoja del dd/mm", "Descartado"). `applyRef`
  devuelve `sheetCreatedAt`; `appendExchange` y el evento `summary` quedan en `chatState`.
- **Tarea 6 — Motor de la tarjeta de atajos (conversación "inline"):** `inlineAnswer.js`
  (`createInline`, `reduceInline` que ignora eventos de otra tarjeta, `inlineHistory`,
  `inlineView`); el puente avisa con el item (`target: 'chat'|'inline'`) y suma los canales de la
  tarjeta (`setInline`/`subscribeInline`, `sendInline`/`onInlineCommand`), `requestOpen` y
  `setPendingApply`/`takePendingApply`. `useAssistant` pasa de `start` a `run` con un solo
  `AbortController` con dueño (`requestSlot.js`: un atajo nuevo corta y reemplaza la tarjeta;
  chat y tarjeta se avisan entre sí si el otro responde) y atiende `close`, `discard`, `accept`,
  `continue` y `answer`; mientras responde la tarjeta, la prueba no se corrige. Nuevo `useInlineAnswer`; `AssistantHost` solo carga el panel para la tarjeta y lo
  abre con `onOpenRequest`. Documentado en `docs/features/assistant.md`.
- **Tarea 7 — La respuesta de los atajos debajo del texto:** `lib/editor/broteAnchor.js`
  (`blockEndPos`, `createBroteAnchorPlugin`, `BroteAnchorExtension`, `setBroteAnchor`,
  `getBroteAnchor`; con tests): un widget de ProseMirror debajo del bloque donde termina la
  selección, que sigue al texto y se cierra si se borra el bloque de arriba (no entra en el
  Markdown). `InlineAnswerCard` (tarjeta oscura sobre el papel, "Brote · Completar", ✕,
  respuesta en texto plano, propuesta resaltada con Agregar a la hoja / Descartar / Seguir en el
  chat, respuesta del Preguntame, Esc vuelve al editor, anuncio al terminar). La carpeta encola
  los atajos con `target: 'inline'`, dibuja la tarjeta por portal en el widget, la cierra al
  borrarse el bloque o la hoja y al irse de la carpeta, y aplica `takePendingApply` al cargar.
  `SheetEditor` registra la extensión (`onBroteRemoved`, pasado por `FolderSheet`). Documentado
  en `docs/features/folder.md`, `docs/features/sheet-editor.md` y `docs/features/assistant.md`.
- **Tarea 8 — Examen en ventana grande y su registro:** `QuizWindow` (portal, queda montada al
  cerrarse), `QuizRunner` con encabezado, barra de progreso, Salir y Descartar, y
  `study/QuizRecordView` con todas las preguntas. `useAssistant` guarda el detalle con
  `saveAttempt` (`attemptId`, `record`, título y carrera de la sesión) y suma `retryQuizSave`
  (`canRetrySave`, `withSavedAttempt` en `quizSession.js`, con tests); `submitQuiz` no corrige con
  un pedido en curso. `useLeaveWarning` avisa al cerrar la pestaña con una prueba sin terminar.
  El chat muestra "Seguir" / "Ver resultado". Documentado en `docs/features/assistant.md`.
- **Tarea 9 — Resumen en ventana, PDF y "Guardar como hoja":** al llegar el evento `summary`
  `useAssistant` lo guarda solo (`saveSummary`, una vez; `summarySession.js` con tests: `saving` →
  `saved`/`error`, `retrySummarySave` nunca duplica) y el panel abre `SummaryWindow` (reusa
  `QuizWindow`) con `study/SummaryDocument` (secciones numeradas, conceptos clave, "Hojas usadas"
  con fecha UTC sin `new Date`). **Descargar PDF** (`usePrintSummary` + `SummaryPrint` +
  CSS de impresión en `index.css`, sin dependencias), **Guardar como hoja** (`useSaveSummaryAsSheet`:
  aplica en la carpeta o deja `setPendingApply` y navega), **Ver en Mi estudio**, **Reintentar**.
  El chat muestra "Tu resumen «…» está listo · Abrir"; `useLeaveWarning` también con un resumen
  pendiente. Documentado en `docs/features/assistant.md`.
- **Tarea 10 — Sección "Mi estudio":** `/estudio` (`StudyPage`: pestañas Resúmenes / Exámenes, filtro
  por materia con `?tab=` y `?materia=`, borrar con confirmación), `/estudio/resumenes/:id`
  (`SummaryDocument`, Descargar PDF, Guardar como hoja, Borrar) y `/estudio/examenes/:id`
  (`QuizRecordView`, Borrar); `useStudy`/`useStudyItem`; ítem **Mi estudio** en el header y botón
  **Estudio** en la barra de la carpeta (abre la sección filtrada; el filtro de la URL no se descarta
  en una pestaña vacía: `filterOptions` toma las materias de ambas listas, suma "Esta materia" y el
  vacío dice "de esta materia"). Documentado en
  `docs/features/study.md` y `docs/features/navigation-shell.md`.

**Decisiones del diseño (el estudiante no las pidió; spec § 11):**

| Tema | Decisión |
|------|----------|
| Preguntame | La tarjeta trae un cuadro para responder y corrige ahí (una sola vez) |
| Pedidos | Uno a la vez en todo el Brote (tarjeta y panel) |
| Historial | Los atajos no mandan el historial del chat |
| Propuestas | Cada una va junto a su respuesta; rechazada, "Descartado" en una línea |
| Examen | Ventana sobre la página (no una página); "Salir" no lo pierde |
| Resultado | Muestra todas las preguntas, no solo las falladas |
| Conceptos clave | Con una línea de definición |
| Resumen | Se guarda solo y dice en cuántas hojas se basó |
| PDF (ADR-022) | Con la impresión del navegador, sin librerías |
| Guardar como hoja | Se conserva para el resumen |
| Borrado | Resúmenes y exámenes se pueden borrar (de verdad, con confirmación) |
| Versión | 0.18.0 y ADR-022 |
| Tarjeta del atajo | Va dentro del texto (empuja lo de abajo), no flotando encima |
| Prueba a medias | No se guarda: cerrar la pestaña la pierde, con aviso del navegador |
| Materia y carrera | Resúmenes y exámenes las siguen (papelera y borrado definitivo) |

**Estado:** Edge Function `assistant` desplegada y Fase 14.1 verificada en el navegador por el
estudiante el 2026-10-26. La migración `0009` quedó aplicada el 2026-10-22. Sin dependencias nuevas.

**Cierre de documentación (Tarea 11):** ADR-022, estructura de carpetas y rutas en
`docs/02-architecture.md`, Fase 14.1 en `docs/01-project-overview.md`, estado de la `0009` en
`docs/DB_SCHEMA.md`, resumen de uso y límites conocidos en `docs/features/assistant.md` y filas de
lookup en `CLAUDE.md` y sus copias.

### Fixed — Correcciones de la revisión final (Fase 14.1)

- **Correcciones de la revisión final:** el título del examen y el `career_id` salen de la helper pura
  `requestMeta` (exámenes de carrera/todas sin la materia de la carpeta; «todas mis materias» sin carrera);
  exámenes viejos sin título muestran «Examen anterior · …» (`itemTitle`); la tarjeta de atajos se trae a
  la vista y devuelve el foco al editor; «Guardar como hoja» cierra la ventana (no duplica); el encabezado
  entra en pantallas de 375px; aviso al salir si falló el guardado; mensaje propio si solo fallaron los
  temas flojos; título y alcance del resumen armados en el cliente (`summaryTitle`); `study.md` corregido.
- **«Tomame examen» no funcionaba nunca** (request: "tomar examen no funcionó, puedes revisarlo?"):
  Gemini omitía `answer_index` (opcional en `QUIZ_SCHEMA`) y `validateQuiz` rechazaba la prueba entera
  con `invalid_output`. Ahora los cuatro campos de respuesta son obligatorios (relleno en los que no
  corresponden) y el prompt lo pide. Archivos: `supabase/functions/assistant/quiz.js`, `prompt.js`,
  `quiz.test.js`, `docs/features/assistant.md`. Verificado contra la función publicada con un usuario
  de prueba (examen y corrección de desarrollo OK; usuario borrado).
- **El examen seguía fallando con hojas sin títulos `#`:** sin temas, el modelo devuelve `topic` vacío y
  `validateQuiz` rechazaba la prueba. Ahora una pregunta sin tema toma `DEFAULT_TOPIC` = "General" (es
  el tema que usa el Repaso de errores) y el prompt lo pide. Reproducido y verificado con el contenido
  real de una hoja sin títulos, en la función publicada. Archivos: `quiz.js`, `prompt.js`, `quiz.test.js`.

---

## [0.17.0] — 2026-10-19

### Added — El Brote, asistente de IA (FASE 14)

> Request: "pasar a la fase 14".
> Spec: `docs/superpowers/specs/2026-10-19-asistente-ia-design.md` · plan:
> `docs/superpowers/plans/2026-10-19-fase-14-asistente.md` · doc de la feature:
> `docs/features/assistant.md` · decisión: ADR-021.

**Decisiones del brainstorming y de la implementación:**

| Tema | Decisión |
|------|----------|
| Entrada | Un único punto: el Brote flotante, con panel lateral y barra de atajos sobre el texto seleccionado |
| Proveedor (ADR-021) | Gemini, solo desde la Edge Function `assistant`; `GEMINI_API_KEY` y `GEMINI_MODEL` son secrets de la función |
| Datos | La función usa la `anon key` + el JWT del usuario (RLS), nunca `service_role`; mapa liviano + herramientas de solo lectura en vez de mandar toda la carrera |
| Escritura | Nunca directa: propuestas (`append`, `replace_selection`, `new_sheet`) que el usuario acepta; entran por el editor de la carpeta abierta y su autosave. No borra hojas |
| Fuente | "Mis apuntes" o "Con conocimiento externo" (marcado como externo) |
| Cuotas | En el servidor, por plan y balde (`config.js`, valores **provisorios**); fallan cerrado si no se puede contar el uso |
| Uso | Se descuenta si la acción terminó bien o si agotó los pasos (`steps`) después de mostrar algo útil; nunca ante errores de Gemini |
| Corrección de pruebas | `quiz_grade` con su propio balde `grade` (migración `0008`) |
| Huecos / conexiones | `gaps` libre dentro del tope `extras` (3/mes, Ruling P); `connections`, `study_plan` y `weak_review` solo Premium |
| Respuestas | Texto plano (`whitespace-pre-wrap`), nunca HTML ni Markdown renderizado |
| Historial | No se guarda: vive mientras dure la sesión |
| Personaje | SVG propio con 6 estados animados por CSS (quieto con `prefers-reduced-motion`); se descartó el 3D real |

**Datos (`0007_asistente.sql` y `0008_quiz_grade_usage.sql`, aplicadas el 2026-10-19):**
- Tablas `user_plans` (solo `select` propio: el plan se cambia a mano en Supabase; sin fila =
  `free`), `ai_usage` (solo `select` e `insert` propios), `quiz_attempts` y `weak_topics`, todas
  con RLS y `user_id default auth.uid()`. Sin funciones SQL nuevas.
- `0008`: `ai_usage.action` admite `quiz_grade`.

**Edge Function `assistant` (`supabase/functions/assistant/`):**
- `handler.js` (lógica testeable con dependencias inyectadas): CORS, 401 sin JWT, 503 sin
  secrets, 400 pedido inválido o alcance inexistente/en la papelera, 403 función de Premium, 429
  tope agotado; stream SSE con eventos `text`, `tool`, `proposal`, `quiz`, `grades`, `usage`,
  `error` y `done`; corte por timeout o desconexión. `index.js` solo cablea Deno.
- `config.js` (acciones, baldes, topes provisorios, funciones por plan, máximos), `quota.js`,
  `request.js`, `topics.js` (paridad con `extractHeadings`), `careerMap.js` (mapa liviano),
  `tools.js` + `supabaseDb.js` (`read_sheet`, `list_subject_topics`, `search_notes`,
  `get_agenda` y `propose_*`; ignoran la papelera; `allowedSubjectIds` nunca es `null`),
  `prompt.js` (contenido de las hojas como datos), `gemini.js`, `sse.js`, `loop.js` (tope de
  pasos), `quiz.js` (salida JSON validada) y `account.js`.
- Acciones: `chat`, `shortcut`, `summary`, `quiz`, `weak_review`, `study_plan`, `gaps`,
  `connections` y `quiz_grade`.

**Cliente:**
- `AssistantHost` (el Brote flotante; recuerda abierto/cerrado; en modo lectura se oculta sin
  desmontarse), `AssistantPanel` (lazy; modo, alcance y chips "Resumir materia", "Tomame examen",
  "Repaso de errores", "Plan de estudio", "Detectar huecos" y "Conexiones entre materias"; los de
  Premium avisan sin llamar al servidor), `ChatThread`, `ProposalCard`, `SelectionShortcuts`
  (Explicar, Refutar, Completar, Preguntame) y `QuizRunner` (una pregunta por vez, puntaje y
  errores con link a la hoja).
- Hooks `useAssistant` y `useAssistantContext`; lógica pura en `src/lib/assistant/` (`sse`,
  `readSseStream`, `chatState`, `bridge`, `requestBuilder`, `shortcuts`, `editorApply`,
  `applyProposal`, `quizSession`, `quizScore`, `weakTopics`, `assistantError`); services
  `assistant`, `userPlan` y `quizResults`.
- La carpeta publica su contexto en `assistantBridge` y aplica las propuestas solo si son de la
  carpeta abierta; `replace_selection` verifica que el texto no haya cambiado. Los atajos se
  encolan en el puente y la cola se descarta al desmontarse la carpeta.
- Pruebas: se corrigen y guardan una sola vez (`open` → `grading` → `done`); un error inesperado
  cierra la prueba en `done` con el error. Los temas fallados alimentan el "Repaso de errores".
- `Modal`/`ConfirmDialog` y `UndoToast` se renderizan por portal en `document.body` (quedan sobre
  el Brote). Íconos nuevos en `Icon.jsx`; `extractHeadings` acepta saltos `\r\n`.

**Archivos afectados:** `supabase/migrations/0007_asistente.sql`, `0008_quiz_grade_usage.sql`;
`supabase/functions/assistant/**`; `src/lib/assistant/**`; `src/components/features/assistant/**`;
`src/hooks/useAssistant.js`, `useAssistantContext.js`; `src/services/assistant.service.js`,
`userPlan.service.js`, `quizResults.service.js`; `src/components/layout/AppLayout.jsx`;
`src/pages/SubjectFolderPage.jsx`; `src/components/ui/{Modal,UndoToast,Icon}.jsx`;
`src/constants/storageKeys.js`; `src/lib/markdown/headings.js`; `src/index.css`; `package.json`
(`npm test` incluye `supabase/functions/**`); `.env.example`.

**Docs:** ADR-021 y árbol de carpetas en `docs/02-architecture.md`; `docs/features/assistant.md`
(nuevo); `API_DOCS.md` (Edge Function y services), `DB_SCHEMA.md`, `03-security.md` (apartado del
asistente), `01-project-overview.md` (Fase 14 y **Fase 17: planes y pago simulado**, pendiente
al final) y las reglas de IA (`CLAUDE.md` y sus 4 copias).

**Fixed — revisión final de la rama:**
- El mapa que va a Gemini traía todas las hojas "(sin temas)" en producción (`loadTree` no trae
  `content_md`): ahora `listSheetsContent` lee el contenido **solo de las materias del alcance**.
- **Ruling Q:** "Detener", cerrar la pestaña o vencer el plazo total después de algo útil
  descuenta uso (antes era gratis); antes de algo útil, no.
- Plazo total del pedido `REQUEST_DEADLINE_MS` = 120 s (por debajo del corte de ~150 s de
  Supabase) → error `timeout`.
- Sin `SUPABASE_URL` o clave anon (fallback `SUPABASE_PUBLISHABLE_KEY`) → 503 `config` con
  CORS en vez de un 500 sin CORS; `handleSafely` devuelve JSON 500 con CORS ante cualquier error
  no previsto. El panel muestra "El asistente todavía no está configurado (faltan las claves de
  la función)." ante un 503 `config`.
- `scope.id` y `selection.sheetId` se validan como UUID (400 en vez de un 500 de PostgREST).
- Con una prueba abierta, "Tomame examen" y "Repaso de errores" quedan deshabilitados con el
  motivo visible; nuevo "Descartar prueba" (sin red).
- **Ruling R:** `quiz_grade` siempre viaja en modo `notes` (no gasta el cupo externo).
- Un free en Inicio ya no pierde la pregunta escrita si el pedido no sale.
- Se quitaron `bridge.peekRequest` y `ChatState.grades` (sin uso).
- `supabase/config.toml` con `[functions.assistant]` (`verify_jwt = false`, `entrypoint`);
  pasos de deploy para Windows y pruebas post-deploy en `docs/features/assistant.md`; aviso de
  privacidad del nivel gratuito de Gemini en `03-security.md`.

**Tests:** `npm test` = 385 tests, todos pasan. `npx eslint src supabase` sin salida y
`npm run build` ok. `grep -ri "AIza" dist src` sin coincidencias; el nombre `GEMINI_API_KEY`
solo aparece en `docs/`, `CHANGELOG.md` (texto), `.env.example` (sin valor) y `supabase/`.

**Límites conocidos:**
- El conteo de uso no es transaccional (chequear y después registrar): pedidos simultáneos
  pueden pasar el tope por tantos como corran en paralelo.
- En el nivel gratuito de Gemini, Google puede usar los apuntes enviados para mejorar sus
  productos: para usuarios reales, clave con facturación.
- `misses` de `weak_topics` se calcula en el cliente: dos pruebas a la vez pueden pisarse.
- El historial del chat no se guarda; las respuestas son texto plano.
- Las propuestas solo se aplican con la carpeta de esa materia abierta.
- Topes y funciones por plan provisorios; no hay pantalla de planes (Fase 17).

> **Pendiente del estudiante:** desplegar la función y cargar los secrets
> (`npx supabase secrets set GEMINI_API_KEY=… GEMINI_MODEL=…` y `npx supabase functions deploy
> assistant --no-verify-jwt --use-api`, ver `docs/features/assistant.md`). Después, la verificación en el navegador
> (panel, atajos, propuestas, pruebas) y con dos cuentas (una no ve los apuntes de la otra por
> el asistente).

## [0.16.0] — 2026-10-15

### Added — Papelera, adjuntos, plantillas e importar (FASE 13)

> Request: "quiero trabajar en la fase 13".
> Spec: `docs/superpowers/specs/2026-10-15-fase-13-design.md` · plan:
> `docs/superpowers/plans/2026-10-15-fase-13.md`.

**Decisiones del brainstorming:**

| Tema | Decisión |
|------|----------|
| Adjuntos | Solo en hojas; imágenes dentro del texto y lista "Adjuntos" al pie de la hoja |
| Papelera | Carreras, materias y hojas (en cascada); 30 días y se borra sola |
| Plantillas | 4 de fábrica + "Guardar como plantilla" |
| Importar | `.md`/`.zip` en una materia + restaurar un export de Studree + imágenes |
| Almacenamiento (ADR-020) | Bucket privado + tabla `attachments` + referencias `adjunto:<id>` con links firmados |
| Papelera (ADR-019) | Columna `deleted_at` en `careers`, `subjects` y `sheets` |
| Purga | La hace la app al iniciar sesión (sin servidor) |

**Datos (`0006_fase13.sql`, aplicada el 2026-10-15):**
- Columna `deleted_at` en `careers`, `subjects` y `sheets`; tablas `attachments` y
  `sheet_templates` con RLS; bucket privado `attachments` con políticas por primera carpeta.
- Funciones `security invoker`: `trash_item`, `restore_item`, `list_trash`,
  `list_expired_trash` y `attachment_paths_for`. `trash_item` y `list_expired_trash` usan
  `clock_timestamp()` (no `now()`) para que dos borrados en una misma transacción tengan
  marcas distintas.
- Probada antes de aplicarla con un `begin … rollback` con asserts, incluida la RLS cruzada
  entre usuarios (21 usuarios).

**Papelera (ADR-019):**
- Borrar una carrera, materia u hoja la manda a la papelera (30 días) con aviso "Deshacer";
  página `/papelera` (restaurar, borrar para siempre, vaciar) y entrada en el explorador.
- Purga de lo vencido una vez por sesión (`useTrashPurge`); borrar para siempre elimina antes
  los archivos de Storage.
- Toda lectura filtra `deleted_at` (`softDelete` en `crudService`, `searchContent`,
  `getLastEditedSheet`); las correlativas hacia materias en la papelera se descartan en el
  cliente (`livePrerequisites`).

**Adjuntos (ADR-020):**
- Soltar, pegar o usar el clip (siempre visible en la cápsula; sin hoja con foco adjunta a la
  última, deshabilitado si la carpeta no tiene hojas). Máximo 20 MB.
- Las imágenes se ven dentro del texto; el marcador "Subiendo…" es el propio nodo de imagen
  (`adjunto:<id>` antes de terminar la subida). Los otros archivos se insertan como link
  enseguida y todos van en la lista al pie de la hoja.
- Al pegar, solo los portapapeles con archivos y sin `text/plain` ni `text/html` (capturas)
  cuentan como adjuntos; lo de Word, Excel o la web pega normal.
- Una hoja nueva se crea antes de subir (`ensureCreated` en el saver).

**Plantillas:**
- "Nueva hoja ▾" (botón partido): en blanco, 4 de fábrica (Clase, Resumen, Práctica, Repaso
  para parcial) o propias; "Guardar como plantilla" (sin adjuntos) y administrador. La hoja
  creada desde una plantilla se guarda al crearse.

**Importar:**
- `.md` sueltos y `.zip` (export de Studree o vault de Obsidian) en una materia, o restaurar
  un export completo desde el panel de carreras; las imágenes y archivos del zip se suben como
  adjuntos y cada hoja conserva su fecha.
- Duplicados: mismo minuto de creación y mismo contenido ignorando los destinos de links e
  imágenes (un export con imágenes vuelto a importar se detecta como duplicado). La raíz
  `Studree/` se descarta si hay al menos una carpeta más; se normalizan las rutas de Windows
  (`\`); se aceptan BOM y frontmatter vacío.

**Export:**
- El `.zip` lleva los adjuntos en `adjuntos/`; las rutas se codifican por segmento
  (`encodeURIComponent` más paréntesis, así sobrevive el `#`). Si una descarga falla, la
  referencia pasa a `[imagen: …]` / `[archivo: …]` y el diálogo avisa. El `.md` único y
  "Copiar para IA" describen los adjuntos como `[imagen: …]` / `[archivo: …]`.

**Dependencias:** `@tiptap/extension-image@3.31.3` (autorizada). Se agregó el script
`npm test` (`node --test`).

**Docs:** ADR-019 y ADR-020 en `docs/02-architecture.md`; `docs/features/{trash,attachments,sheet-templates,import}.md`
nuevos; `folder.md`, `navigation-shell.md`, `markdown-export.md`, `API_DOCS.md`, `DB_SCHEMA.md`,
`03-security.md`, `01-project-overview.md` y las reglas de IA (`CLAUDE.md` y sus 4 copias).

**Tests:** `npm test` = 62 tests, todos pasan (puras de adjuntos, papelera, export, import,
saver, correlativas vivas y plantillas). `npx eslint src` sin salida y `npm run build` ok.

> **Pendiente:** la verificación en el navegador no se pudo hacer (la extensión de Chrome no
> estaba conectada): adjuntos de punta a punta en el editor, papelera completa, plantillas e
> export/import de ida y vuelta.

---

### Fixed (revisión final)

- **Papelera:** "Borrar para siempre" y "Vaciar papelera" ya no pueden borrar algo vivo:
  `purgeForever` confirma que la fila sigue en la papelera antes de tocar archivos y filtra
  `deleted_at` en el `DELETE`; la página recarga después de cada acción y "Vaciar" pide la lista
  de nuevo. La confirmación nombra los otros elementos listados que arrastra un borrado.
- **Export:** los adjuntos se piden de a 100 hojas (antes un `IN` gigante fallaba con cientos de
  hojas) y solo para el `.zip`.
- **Adjuntos:** los nombres con `_ * ~ ! #` etc. ya no ganan barras en cada export→import, y la
  detección de duplicados del import ignora esos escapes.
- **Plantillas:** una hoja de plantilla ya no se crea dos veces (StrictMode / remontaje): el
  primer guardado va en un efecto y hay un registro de creates por hoja local.
- **Importar:** las hojas importadas no se suman a la cache local (crecía al cuadrado).
- **Inicio y Ctrl+K:** no muestran hojas de una materia que está en la papelera.

## [Landing, sin versión asignada] — 2026-10-21

### Added — Landing pública en `/bienvenida`

> Request: "analices el proyecto y armes una landing perfecta para la aplicacion", con foco en
> clonar el conocimiento del estudiante a una IA, presentando todas las fases (incluida la 14)
> como terminadas. Se usaron las skills ui-ux-pro-max y frontend-design y búsquedas en 21st.dev
> solo como referencia (no se copió código de terceros).

- **Ruta nueva `/bienvenida`** (`ROUTES.welcome`), pública y fuera de `AppLayout`. Se eligió en
  lugar de `/` porque `AuthProvider` abre una sesión anónima a todo visitante: nunca hay "sin
  sesión". `/` y el resto de la app no cambian.
- **Bloques:** hero con el árbol y el Brote, el problema (chat genérico vs. el Brote con tus
  hojas), cómo funciona, el Brote, tu carpeta, tu conocimiento es tuyo (export a Markdown),
  planes (sin precios ni topes) y cierre. Los ejemplos están hechos a mano; sin testimonios ni
  cifras.
- **"Empezar gratis"** entra a `/` (sesión de invitado; la cuenta con email se agrega desde el
  Perfil). No hay botón "Entrar": `/entrar` rebota a quien ya tiene sesión.
- **Aislamiento:** no se tocaron `tailwind.config.js`, `index.css`, `package.json`, `LoginPage`,
  `AuthProvider` ni ningún servicio. Chunk aparte (`lazy`); el bundle principal creció 0,39 kB
  (469,59 → 469,98 kB). Sin dependencias nuevas.
- **SEO básico:** `<title>`, descripción y Open Graph en `index.html`.
- **Tests:** `landingCopy.test.js` (`node --test`) impide emojis, precios y cifras inventadas en
  los textos.
- Archivos: `src/pages/LandingPage.jsx`, `src/features/landing/**`, `src/App.jsx`,
  `src/constants/routes.js`, `index.html`, `CLAUDE.md` (+ copias), `docs/features/landing.md`,
  `docs/01-project-overview.md`, `docs/02-architecture.md`.

---

## [0.15.0] — 2026-10-15

### Changed — Rediseño visual (ADR-018)

> Request: "las hojas tienen que estar centradas dentro de la pantalla… esta todo de 1 solo
> color… aplicaria las skills que tenemos disponibles… y aplicar el logo original" +
> "en el inicio no se tiene que ver [el explorador] ni las ventanas abiertas de las materias".

- **Carpeta:** hojas centradas en la pantalla y más anchas (hasta 52rem), en papel crema con
  renglones y el margen del color de la materia; `#` en Bricolage Grotesque con ese color;
  links y `[[links]]` en el color de la materia; índice con línea y tema activo resaltado;
  herramientas en una cápsula ("Título", "Subtítulo", "Tarea", "Cita", "Leer", "Exportar").
- **Inicio:** saludo con la fecha y la próxima fecha importante, grilla bento de paneles de
  vidrio, "Seguí donde dejaste" con la hoja que asoma, "Esta semana" como bloque con número,
  notas como post-it. Sin explorador ni tabs.
- **Shell:** logo original (`public/logo.jpg`, header y favicon; se borró `logo.svg`),
  buscador `Ctrl K` en el header, materias abiertas como pastillas con su color, explorador
  cerrado por defecto (`Ctrl+B`, se recuerda en `studree:ui:explorer-open`).
- **Estilo:** luz de lámpara (`.lamp`), vidrio (`.glass`), papel (`.paper-sheet`), tokens
  `paper.line`, `postit`, `surface-lit`, `font-display`; Inter y Bricolage Grotesque desde
  Google Fonts (Inter antes no se cargaba); `theme-color`.
- **Accesibilidad:** íconos SVG propios (`components/ui/Icon.jsx`) en lugar de emojis; foco
  visible global; la ✕ de tabs y de hojas aparece también con foco; el drawer cerrado queda
  `inert`; la hoja que asoma respeta `prefers-reduced-motion`.
- **Fix (índice de temas):** al elegir un tema el índice marcaba el anterior (el umbral del
  tema activo, 140 px, quedaba por encima del `scroll-margin-top` de 144 px de los headings);
  ahora el umbral sale del `scroll-margin-top` real. Los últimos temas, que no pueden subir
  hasta arriba, quedan marcados al elegirlos.
- **Nuevo:** `src/constants/subjectTones.js` (tonos con contraste ≥ 4.5:1 por color de
  materia), `src/lib/home/greeting.js`.
- Archivos: `tailwind.config.js`, `src/index.css`, `index.html`, `public/logo.jpg`,
  `layout/{Header,WorkspaceLayout,TabBar}.jsx`, `pages/{HomePage,SubjectFolderPage}.jsx`,
  `features/folder/*`, `features/home/*`, `sheetEditor/EditorToolbar.jsx`,
  `ui/{Icon,EmptyState,Drawer}.jsx`, `constants/storageKeys.js`, docs.

---

## [0.14.0] — 2026-10-14

### Added — Inicio útil (FASE 12)

**Request original:** "Al abrir Studree (ya logueado) la app tiene que abrir en el Inicio",
con "Seguí donde dejaste" (última hoja editada, materia, fecha y click directo a
`/materias/:subjectId?hoja=:sheetId`), un calendario de fechas importantes, tareas
pendientes, notas rápidas y propuestas del brainstorming. En paralelo con La Carpeta (otro
agente). Spec: `docs/superpowers/specs/2026-10-14-inicio-design.md`; plan:
`docs/superpowers/plans/2026-10-14-inicio.md`.

Decisiones del usuario:
- el Inicio va dentro del workspace;
- `/` es el Inicio y la bienvenida pública se eliminó;
- las fechas son solo título + día;
- calendario con mes + "Próximas";
- tareas con fecha límite opcional y "Hechas";
- las tareas también se marcan en el calendario;
- notas en tarjetas sueltas;
- extras: resumen de la semana y próxima fecha;
- preview del primer renglón;
- vencidas en rojo.

**Migración `0005_home.sql` aplicada** el 2026-10-15 (solo agrega tablas, idempotente).

#### Datos
- `supabase/migrations/0005_home.sql` (**nuevo**): `important_dates`, `tasks` y
  `quick_notes`, con RLS `_owner`, `user_id default auth.uid()`, `set_updated_at` y
  checks de largo. No hay funciones nuevas.
- `crudService.js`: flag `notifies` (default `true`). Con `false`, las tablas del Inicio no
  recargan el explorador.
- Services **nuevos**: `importantDates.service.js`, `tasks.service.js`,
  `quickNotes.service.js` y `home.service.js` (`getLastEditedSheet`: una consulta con
  `limit 1`, sin `title`, preview de una sola hoja).
- `types/models.js`: `ImportantDate`, `Task`, `QuickNote` y `LastSheet`.

#### UI
- `pages/HomePage.jsx` reescrita: grilla de 2 columnas en desktop y 1 en el celular
  (orden: resumen, seguí, próxima fecha, tareas, calendario, notas).
- `components/features/home/` (**nuevo**): `HomePanel`, `ContinueCard`, `NextDateCard`,
  `WeekSummary`, `CalendarPanel`, `DateFormModal`, `TaskList` y `QuickNotes`.
- `hooks/useHome.js` (**nuevo**): bloques independientes, escrituras optimistas y borrado
  de notas con "Deshacer" (5 s, que se manda igual al salir).
- `lib/home/` (**nuevo**, puras): `dates.js`, `calendar.js` (grilla de 6×7 que empieza el
  lunes), `preview.js` y `summary.js`. `constants/homeLimits.js` (**nuevo**).
- Ruteo:
  - `App.jsx`: `/` dentro de `RequireAuth` + `WorkspaceLayout`;
  - `AppLayout.jsx`: `/` exacta es ruta del workspace;
  - `LoginPage.jsx`: vuelve a `/`;
  - `ContinueCard` usa `subjectFolderPath(subjectId, sheetId)` de La Carpeta.

#### Docs
- `docs/features/home.md` (**nuevo**).
- Actualizados: `DB_SCHEMA.md`, `API_DOCS.md`, `02-architecture.md` y
  `01-project-overview.md`.
- Fila de lookup en `CLAUDE.md` y sus 4 copias.

> Es 0.14.0 porque La Carpeta ya tomó la 0.13.0. Mergeada en `rama-nicolas` el 2026-10-15.

## [0.13.0] — 2026-10-14

### Changed — La Carpeta (FASE 11)

**Request original:** "me gustaría que por materia haya una hoja y vas agregando más en el
mismo lugar estilo Word… como si fuera una carpeta escolar", fondo blanco para el
contenido, buscar por temas, herramientas para leer mejor, y estados de materia que se
diferencien. Decisiones en el brainstorming: carpeta continua con los datos divididos en
hojas, sin dibujo de hojas, orden cronológico sin reordenar, papel blanco solo en las hojas,
índice de temas + buscador + modo lectura, hojas sin título. Spec:
`docs/superpowers/specs/2026-10-14-carpeta-design.md`; plan:
`docs/superpowers/plans/2026-10-14-carpeta.md`.

**Migración `0004_carpeta.sql` aplicada** (destructiva, autorizada). Probada antes en
`begin … rollback` con asserts; esa prueba encontró que los triggers de la 0003 dejaban el
contenido en NULL al anular títulos, así que se dropean primero.

#### Datos (ADR-017)
- Cada título de hoja pasó a ser el primer tema (`# título`); `title` queda NULL.
- Se eliminan `sheet_links` (+ triggers/funciones), `units`, `topics`, `sheets.topic_id`,
  `sheets.pos_x/pos_y` y `subjects.map_x/map_y`. `save_node_positions` solo acepta `subjects`.

#### La Carpeta (`features/folder.md`, **nuevo doc**)
- `SubjectFolderPage` (**nuevo**): hojas en orden cronológico sobre papel blanco, cada una
  con su autosave (`useSheetAutosave`, **nuevo**, misma regla de borrador de la Fase 0).
- **＋ Nueva hoja**: se guarda recién con contenido. `?hoja=:id` posiciona (contrato con el Inicio).
- **Índice de temas** (`extractHeadings`), **buscador** con resaltado en todas las hojas
  (`HighlightExtension` + `computeHighlights`), **`[[Tema]]` clickeable**, **modo lectura**.
- `/hojas/:id` redirige a la carpeta (`SheetRedirectPage`, **nuevo**).

#### Shell, export y estilos
- Tabs por materia; explorador Carrera → Materia (con cantidad de hojas); Ctrl+K abre la
  carpeta en la hoja encontrada (materia + fecha + fragmento).
- Export: cada hoja con su fecha como heading; `.zip` con archivos `AAAA-MM-DD HH-MM.md`
  y `creada` en el frontmatter.
- Tokens `paper`, `ink`, `warn`. Estados: `○ Pendiente`, `◐ Cursando` (ámbar),
  `✓ Aprobada`, `🔒 Bloqueada` (punteado).
- `@tiptap/pm` declarado en `package.json` (ya estaba instalado como peer).

#### Eliminados
`SubjectMapPage`, `SheetPage`, `features/subjectMap/*`, `SheetListItem`,
`SheetLinksPanel`, `useSubjectMap`, `useSheet`, `useSheetLinks`, `sheetLinks.service.js`,
`computeSheetLayout`, `appendWikiLink`/`removeWikiLink`/`includesTitle`.

#### Fixed (revisión final de la rama)
- Borrar una hoja nueva mientras se creaba la dejaba viva: ahora se borra por `key` con el
  estado actual, y un `create` en vuelo que vuelve después de borrar elimina la fila creada.
- Las hojas nuevas no tenían borrador local (se perdía lo escrito sin conexión): ahora lo
  tienen y se restauran al abrir la materia.
- Cambiar de materia arrastraba el scroll y podía mostrar hojas de la anterior: la carpeta
  se remonta por materia y las cargas viejas se descartan.
- Con el buscador abierto, la vista saltaba al resultado en cada pausa al escribir.
- Un heading vacío o dentro de una lista desalineaba el índice con el editor.
- Si fallaba la carga de hojas, los editores se abrían sobre la cache vieja.
- La lógica de guardado se movió a `lib/editor/sheetSaver.js` (sin React, con pruebas).

#### Pendiente
- Medir el montaje con una materia grande: en desarrollo, la consola muestra
  `[carpeta] N hojas montadas en X ms` (criterio < ~1 s).

---

## [0.12.0] — 2026-10-14

### Changed — Jerarquía de 3 niveles + canvas de hojas con `[[links]]` (FASE 10 / Fase 1)

**Request original:** analizar a fondo el proyecto contra la visión, y después
"completá la fase 0 y fase 1". Decisiones del usuario en el brainstorming: pasar a
**Carrera → Materia → Hoja** ("es tedioso ir abriendo y abriendo") y que el canvas de
materia muestre **las hojas como nodos conectadas por links** (opción A). Spec:
`docs/superpowers/specs/2026-10-14-diagnostico-fases-0-1-design.md`; plan:
`docs/superpowers/plans/2026-10-14-fases-0-1.md`.

**Migración `0003_three_levels_and_sheet_links.sql` aplicada** (2026-10-14) vía
Management API. Antes se probó dentro de una transacción con `rollback` (asserts de links,
rename, títulos con caracteres especiales, autoenlace, duplicados, whitelist, posiciones),
y después con un E2E como usuario autenticado (RLS de `sheet_links` y de la RPC; otro
usuario no puede mover nodos ajenos). Datos migrados: 0 hojas sin `subject_id`.

#### Datos (ADR-014, ADR-015, ADR-016)
- `sheets.subject_id` (backfill desde tema → unidad), `sheets.pos_x/pos_y`, títulos únicos
  por materia, `topic_id` legado (`on delete set null`). `units`/`topics` deprecadas.
- `sheet_links` + RLS, **derivada del Markdown** por triggers (`refresh_sheet_links`); el
  rename de una hoja reescribe los `[[título viejo]]` que la apuntaban.
- RPC `save_node_positions` (security invoker + whitelist).
- `updated_at` de hojas solo cambia con título o contenido.

#### Canvas de materia (`subject-map.md`, reescrito)
- Hojas como nodos (`SheetNode.jsx`, **nuevo**); conectar dos nodos agrega `[[destino]]` al
  origen; click en la flecha lo quita; ＋ crea una hoja ya enlazada; vista **Lista**
  (`SheetList.jsx`, **nuevo**). Layout `computeSheetLayout`: dagre para las conectadas,
  grilla debajo para las sueltas.
- `useSubjectMap` reescrito (materia + hojas sin contenido + links).
- **Eliminados:** `UnitNode`, `TopicNode`, `SubjectRootNode`, `SheetListPanel`, `useSheets`,
  `units.service.js`, `topics.service.js`.

#### Editor (`sheet-editor.md`)
- Panel **Enlaces** (`SheetLinksPanel.jsx`, `useSheetLinks.js`, **nuevos**): salientes,
  backlinks y `[[títulos]]` sin hoja con botón para crearla.
- `lib/markdown/wikiLinks.js` (**nuevo**); `editorToMarkdown` desescapa `\[\[ \]\]`.
- "← Volver a la materia"; error claro si el título ya existe (y vuelve al anterior).

#### Explorador, palette y export
- Explorador y palette a 3 niveles; el rename muestra el error debajo de la fila.
- Export: alcance **todas mis carreras** (botón "Exportar todo" en `/carreras`),
  **📋 Copiar para IA** (portapapeles + preámbulo), headings de las hojas corridos de nivel
  (sin tocar bloques de código), nombres del `.zip` deduplicados, frontmatter
  `carrera/materia/fecha`.

#### Archivos
`supabase/migrations/0003_three_levels_and_sheet_links.sql`, `src/services/{crudService,
cache.service,sheets.service,sheetLinks.service}.js`, `src/hooks/{useSubjectMap,useSheet,
useSheetLinks,useExplorerTree,useExportTree,useCareerMap}.js`, `src/lib/markdown/
{wikiLinks,serialize}.js`, `src/lib/graph/dagreLayout.js`, `src/lib/export/*`,
`src/components/features/{subjectMap,sheetEditor,explorer,commandPalette,export}/*`,
`src/components/layout/{WorkspaceLayout,AuthProvider,Header,TabBar}.jsx`,
`src/pages/{SubjectMapPage,SheetPage,CareersPage,CareerMapPage,HomePage}.jsx`,
`src/types/models.js`, docs.

---

## [0.11.0] — 2026-10-14

### Fixed — Estabilización (FASE 9 / Fase 0 del diagnóstico)

- **Borrador del editor pisaba cambios de otro dispositivo** (`useSheet.js`): el borrador
  ahora es `{ content, baseUpdatedAt }`, solo gana si el servidor no cambió desde entonces,
  y se borra después de guardar bien.
- **Autosave perdido al salir** de la hoja antes de los 800 ms: se manda enseguida al
  desmontar y en `pagehide`.
- **Truncado silencioso a 1000 filas**: `crudService.list` y `listByParents` paginan.
- **El explorador bajaba el contenido de todas las hojas**: ahora trae columnas sin
  `content_md`; la búsqueda por contenido del palette va al servidor
  (`sheetsService.searchContent`, debounce 250 ms, desde 3 letras).
- **Tabs huérfanas** de hojas borradas y títulos viejos: se podan y sincronizan con el
  árbol del explorador.
- **Fuga entre usuarios**: `clearAllCache` borra todo `studree:` (también tabs y
  explorador), al cerrar sesión y al entrar con otra cuenta.
- **Un `UPDATE` por nodo** al acomodar un canvas: ahora un solo request
  (`savePositions` → RPC, ADR-016).
- **Canvas desactualizado** al renombrar desde el explorador: los canvas se recargan en
  silencio con `studree:data-changed`.
- **Logo**: SVG nuevo (`public/logo.svg`) con los colores del design system. El JPEG
  anterior parecía un placeholder y decía "STUIDREE". Se eliminó `public/logo.jpg`.

### Removed
- Código muerto: `hooks/useSubjects.js`, `hooks/useEntityById.js`.

### Changed
- `.cursorrules`, `.windsurfrules`, `.clinerules` y `.github/copilot-instructions.md` pasan
  a ser copias de `CLAUDE.md` (estaban desactualizados y describían el modelo viejo).
- Trabajo pendiente de la Fase 8 commiteado (`facab6a`).

---

## [0.10.0] — 2026-10-14

### Changed — Canvas estilo n8n, correlativas opcionales y panel de carreras (FASE 8)

Al probar la app, los canvas no se sentían "estilo n8n": nodos fijos, todo se creaba con
formularios fuera del lienzo y las carreras se veían poco. Decisiones del usuario: mover
nodos a mano **con posición guardada**, carreras **sin** canvas pero más visibles, y poder
elegir si una carrera usa correlativas.

**Migración `0002_manual_layout_and_prereq_toggle.sql` aplicada** (2026-10-14) con la
Management API de Supabase, usando `SUPABASE_ACCESS_TOKEN` de `.env.local` (sin prefijo
`VITE_`, ver `docs/03-security.md`). Se verificó: las 9 columnas nuevas existen, RLS sigue
activo en las 6 tablas y la API REST ya expone `uses_prerequisites` (se recargó la caché
de esquema con `notify pgrst`).

#### Datos (ADR-012, ADR-013)
- `supabase/migrations/0002_manual_layout_and_prereq_toggle.sql` (**nuevo**):
  `careers.uses_prerequisites` (default `true`); `pos_x`/`pos_y` en `subjects`, `units`,
  `topics`; `map_x`/`map_y` en `subjects` (nodo raíz del canvas de materia).
- `services/crudService.js`: `listByParents` (consulta con `IN`), `savePosition`
  (update silencioso), `clearPositions` ("Reordenar"), `update(..., { silent })`.
  Ahora emite el aviso de cambios después de crear / actualizar / borrar.
- `services/dataEvents.js` (**nuevo**): aviso global `studree:data-changed`.
- `careers/subjects/units/topics.service.js`: aceptan `uses_prerequisites` / posición
  inicial. Solo mandan esas columnas cuando hace falta, así crear sigue funcionando sin la 0002.

#### Canvas de carrera (`career-map.md`)
- Nodos arrastrables con posición guardada. Al primer arrastre se "congela" el layout
  entero; **⟲ Reordenar** vuelve al automático.
- Crear materias desde el lienzo: **＋ Materia**, doble click o click derecho en el fondo,
  y **＋** al costado de cada nodo (si hay correlativas, la nueva nace requiriendo a esa).
- Correlativas: unir los puntos de dos nodos → elegir "para cursar / para rendir"
  (`PrerequisiteKindDialog.jsx`, **nuevo**). Click en una flecha → quitarla.
- Interruptor **"Usa correlativas"** en el header. Apagado: sin flechas, sin bloqueos, sin
  🔗, layout en grilla.
- Canvas de alto completo, visible aunque esté vacío ("Agregar primera materia").
- `SubjectNode.jsx` rediseñado: ícono con color, puntos de conexión visibles, acciones al hover.

#### Canvas de materia (`subject-map.md`)
- La **materia es el nodo raíz**, con unidades y temas colgando (como el diseño de referencia).
- Sin formularios: **＋** en la raíz → unidad, **＋** en una unidad → tema, doble click /
  click derecho → unidad en ese punto. Arrastrable + Reordenar.
- Nuevos: `SubjectRootNode.jsx`, `hooks/useFlowCanvas.js`, `lib/graph/canvasPositions.js`,
  `components/ui/PromptDialog.jsx`.

#### Panel de carreras (`careers.md`, **nuevo doc**)
- Tarjetas grandes con color, inicial, tipo (con correlativas / curso), cantidad de materias
  y barra de progreso; métricas arriba; tarjeta "+ Nueva carrera".
- `CareerCard.jsx` y `CareerFormModal.jsx` (**nuevos**): crear / editar nombre, color y tipo.
- `useCareers`: estadísticas por carrera con una sola consulta de materias; `updateCareer`.

### Fixed
- **Borrados sin confirmación**: carreras, materias, unidades, temas, hojas y correlativas
  ahora piden confirmación (`ConfirmDialog` existía pero no se usaba). `Supr` ya no "borra"
  nodos solo en pantalla.
- **El explorador no se refrescaba** al crear o borrar desde un canvas: ahora escucha
  `studree:data-changed`.
- **Consultas N+1**: el explorador pasó a 5 consultas en total; el canvas de materia y el
  export, a 3. Antes era una consulta por cada carrera / materia / unidad / tema.
- **Bundle de 1,2 MB**: las páginas con canvas, el editor y el perfil se cargan con
  `React.lazy`. Bundle inicial: **432 KB** (126 KB gzip). El editor TipTap queda en su propio
  chunk de 520 KB, que solo se descarga al abrir una hoja.
- Mensaje de "falta migración" genérico (antes nombraba solo la 0001).
- Se eliminó la carpeta vacía `scr/` de la raíz.

### Documentación
- `docs/02-architecture.md`: ADR-012 (reemplaza a ADR-008) y ADR-013; estructura y rutas.
- `docs/DB_SCHEMA.md`, `docs/API_DOCS.md`, `docs/01-project-overview.md` (Fase 8),
  `docs/features/career-map.md`, `subject-map.md`, `navigation-shell.md`, `careers.md` (**nuevo**).
- `folders-and-subjects.md`, `concept-map.md` y `resources.md` marcados como **OBSOLETOS**.
- `CLAUDE.md`: reglas de la Fase 7 actualizadas (layout híbrido, correlativas opcionales) y
  tabla de lookup.

### Verificación (Mandamiento X)
- `npm run lint`: sin errores. `npm run build`: compila.
- Funciones de layout probadas con Node (grilla, lugar libre, dagre con nodo raíz).
- Vite transforma sin errores todos los módulos nuevos y modificados.
- ⚠️ **Sin verificación visual en el navegador**: la extensión de Chrome no estaba conectada.
  Falta probar a mano arrastrar, doble click, conectar nodos y "Reordenar" contra Supabase
  con la 0002 aplicada.

### Request original
> Vas a completar el plan y corregir los bugs. si quiero mover los nodos a mano y que la
> posicion quede guardada y las carreras no tienen que ser un canvas de nodos. pero podrias
> estar de otra forma mas facil de ver que como estan ahora, no se ven importantes. tambien
> tienes que poner la opcion de ser o no correlativa la carrera, porq no todas son carreras.

---

## [0.9.3] — 2026-09-28

### Added — Export `.zip` con estructura de carpetas (Método AInnovate · FASE 7.6, cierre)

Completa lo que había quedado pendiente a propósito en la v0.9.0: la prioridad 2 de
`docs/features/markdown-export.md`, un `.zip` con la jerarquía como carpetas y frontmatter
YAML por hoja, para importar a Obsidian o similar.

- `npm install jszip` — se carga con **`import()` dinámico** desde `ExportDialog`, así que
  no entra en el bundle inicial de quien nunca exporta a `.zip` (queda en su propio chunk,
  verificado en el build: `jszip.min-*.js`, ~30 KB gzip).
- `src/lib/export/frontmatter.js` (**nuevo**) — `buildFrontmatter({ subjectName, unitName,
  topicName, date })`, a mano (4 campos, no justifica sumar `js-yaml`).
- `src/lib/export/toZip.js` (**nuevo**) — `subjectTreeToZip(JSZip, subject)` /
  `careerTreeToZip(JSZip, career)`. Nombres de carpeta/archivo sanitizados
  (`/ \ : * ? " < > |` → `-`); las unidades se prefijan `01 - `, `02 - `… según su posición
  en la lista ya ordenada (no el `position` crudo de la base, así no importa si tiene
  huecos).
- `src/lib/export/download.js` — `buildExportFilename` ahora recibe la extensión
  (`md`/`zip`); se separó `downloadBlob` de `downloadTextFile` para reutilizar la descarga
  con el `Blob` que arma `jszip`.
- `src/hooks/useExportTree.js` — cada hoja trae también `updated_at`, que es el campo
  `fecha` del frontmatter.
- `src/components/features/export/ExportDialog.jsx` — nuevo selector de **formato**
  (`.md` / `.zip`) además del de alcance.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (442 módulos, ~7,2 s); `jszip` aparece como chunk separado, no
  en el bundle principal.
- ⚠️ Sin verificación visual en navegador: no se probó en runtime que el `.zip` generado
  abra bien en Obsidian ni que el frontmatter se lea correcto.

### Documentación
- `docs/features/markdown-export.md` — estado a "✅ Implementado", tabla de componentes y
  flujo de uso actualizados, pendiente de `.zip` tildado.
- `docs/01-project-overview.md` — Fase 7.6 marcada como ✅ Completada.

### Request original
> seguimos con el .zip

---

## [0.9.2] — 2026-09-28

### Added — Perfil de usuario (Método AInnovate · FASE 5, cierre)

Cierra la Fase 5: `/perfil` deja de ser un placeholder. Dos bloques: la cuenta actual y un
resumen del contenido cargado.

- `src/components/layout/AuthProvider.jsx` — nuevo `linkIdentity(email, password)`: usa
  `supabase.auth.updateUser({ email, password })` para convertir la sesión **anónima**
  actual en una cuenta permanente sin perder nada (`user_id` no cambia). Responde
  `needsConfirmation` cuando el proyecto de Supabase exige confirmar el email antes de que
  el cambio quede firme.
- `src/hooks/useAuth.js` — `linkIdentity` documentado en el contrato de `useAuth()`.
- `src/pages/ProfilePage.jsx` (reescrito) — card de cuenta: email si la sesión es normal,
  o aviso + formulario de vinculación si es anónima (con el riesgo de perder los datos
  explicado, ver `docs/features/profile.md`); card de resumen: cantidad de carreras,
  materias y hojas, calculada a partir del árbol de `useExplorerTree` (se reutiliza el
  mismo hook del explorador, sin services ni consultas nuevas).
- `docs/features/profile.md` (**nuevo**).

**Deliberadamente fuera de esta entrega:** cambiar contraseña, borrar cuenta, preferencias
visuales — no hay pedido ni caso de uso todavía (Mandamiento I), quedan anotados como
pendiente en el doc de la feature.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (436 módulos, ~6,5 s).
- ⚠️ Sin verificación visual en navegador: en particular, el flujo de vincular una cuenta
  anónima (con y sin confirmación de email activada en el proyecto de Supabase) no se
  probó en runtime.

### Documentación
- `docs/features/profile.md` (**nuevo**).
- `docs/01-project-overview.md` — Fase 5 marcada como ✅ Completada.
- `CLAUDE.md` — nueva fila en la tabla de lookup para `ProfilePage`/`AuthProvider`/`useAuth`.

### Request original
> dale crea el prefil de usuario.

---

## [0.9.1] — 2026-09-28

### Added — Buscador de contenido en el Command Palette (Método AInnovate · FASE 5)

El Command Palette (`Ctrl+K`) ya buscaba por nombre; ahora también busca **dentro del
texto de las hojas** (`content_md`), completando el pendiente "buscador de contenido" de
la Fase 5. Se extendió el palette existente en vez de crear una pantalla nueva, para no
duplicar el punto de entrada de navegación (decisión tomada con el usuario).

- `src/hooks/useExplorerTree.js` — cada `SearchEntry` de tipo `sheet` ahora incluye
  `content: sheet.content_md`. El árbol ya se cargaba entero de una sola vez, así que no
  agrega ninguna consulta nueva.
- `src/lib/search/snippet.js` (**nuevo**, `buildContentSnippet`) — función pura: busca la
  query (substring simple, case-insensitive, no fuzzy) dentro del contenido, limpia la
  sintaxis Markdown más obvia y devuelve ~100 caracteres de contexto alrededor del match.
- `src/components/features/commandPalette/CommandPalette.jsx` — si la query no matchea
  ningún nombre, se prueba contra el contenido de las hojas. Un match por nombre siempre
  rankea mejor que uno por contenido; cuando el resultado viene por contenido, la fila
  muestra el fragmento encontrado en vez de la ruta jerárquica.

Sigue siendo búsqueda de texto plano en cliente — sin full-text search de Postgres ni
RAG/semántica (fuera de alcance, ver `docs/DB_SCHEMA.md` § "Preparado para IA").

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (436 módulos, ~23,5 s).
- ⚠️ Sin verificación visual en navegador: no se probó en runtime que el snippet se vea
  bien con hojas reales (Markdown con listas, código, etc.).

### Documentación
- `docs/features/navigation-shell.md` — nueva sección "Buscador de contenido (Fase 5)".
- `docs/01-project-overview.md` — Fase 5: buscador de contenido marcado como hecho.
- `CLAUDE.md` — tabla de lookup: `lib/search/**` apunta a `navigation-shell.md`.

### Request original
> continua con la siguiente fase
> (aclarado por el usuario: extender el Command Palette existente para que busque también
> dentro del contenido de las hojas, en vez de armar una pantalla de búsqueda dedicada)

---

## [0.9.0] — 2026-09-23

### Added — Export a Markdown único (Método AInnovate · FASE 7.6, parcial)

Implementa la prioridad 1 de `docs/features/markdown-export.md`: exportar una materia o
una carrera completa a un solo `.md` con la jerarquía como headings. El `.zip` (prioridad
2) queda para después, según lo pedido.

- `src/hooks/useExportTree.js` (**nuevo**) — trae el árbol con `content_md` de cada hoja
  vía los services existentes (`loadSubjectTree(subjectId)` / `loadCareerTree(careerId)`).
  Vive aparte de `useSubjectMap`/`useExplorerTree` porque necesita el contenido completo,
  no solo nombres o conteos.
- `src/lib/export/toSingleMarkdown.js` (**nuevo**) — funciones puras
  `subjectTreeToMarkdown` / `careerTreeToMarkdown`: arman el string con los headings por
  nivel (`#`/`##`/`###`/`####`) tal como define el doc de la feature. No convierten nada:
  `content_md` ya es Markdown (ADR-011).
- `src/lib/export/download.js` (**nuevo**) — `buildExportFilename(name)` (formato
  `studree-<nombre>-<AAAA-MM-DD>.md`) y `downloadTextFile(filename, content)` (Blob +
  `URL.createObjectURL`, sin endpoint).
- `src/components/features/export/ExportDialog.jsx` (**nuevo**) — modal de export. Si se
  abre desde una materia, deja elegir alcance (esta materia / toda la carrera); desde una
  carrera el alcance es siempre "toda la carrera". Por ahora solo ofrece `.md`.
- `src/pages/CareerMapPage.jsx`, `src/pages/SubjectMapPage.jsx` — botón "Exportar" en el
  header que abre el diálogo.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (435 módulos, ~12,8 s).
- ⚠️ Sin verificación visual en navegador (misma limitación de fases anteriores del
  rediseño): el flujo completo (abrir diálogo, elegir alcance, descargar y abrir el
  `.md` generado) no se probó en runtime.

### Documentación
- `docs/features/markdown-export.md` — estado a "🟡 Parcialmente implementado", tabla de
  componentes actualizada con lo que existe vs. lo pendiente (`.zip`, `frontmatter.js`).
- `docs/01-project-overview.md` — Fase 7.6 marcada como parcial (`.md` ✅, `.zip` pendiente).

### Request original
> deja el .zip para despues y arranca de inmediato con la fase 7.6

---

## [0.8.0] — 2026-09-14

### Changed — Refactor: hook `useEntityById` + limpieza

- `src/hooks/useEntityById.js` (**nuevo**) — extrae el patrón (`useState` +
  `useEffect` + guarda de `cancelled`) que `CareerMapPage` y `SubjectMapPage`
  repetían línea por línea para traer la carrera/materia dueña de la página.
- `src/pages/CareerMapPage.jsx`, `src/pages/SubjectMapPage.jsx` — usan el hook
  nuevo en vez de su propia carga manual.
- Se borra `tmp-smoke.mjs`, script de prueba manual contra Supabase que ya
  había cumplido su función (nunca estuvo trackeado en git).

### Added — Renombrar desde el explorador

- `src/hooks/useExplorerTree.js` — nueva acción `renameEntity(type, id, name, node)`:
  elige el service correcto por tipo (careers/subjects/units/topics/sheets),
  usa `title` para hojas y `name` para el resto, y recarga el árbol al
  terminar.
- `src/components/features/explorer/ExplorerItem.jsx` — modo edición in-line
  por botón ✏️ (visible al hover). `Enter`/blur confirma, `Escape` cancela.
- `docs/features/navigation-shell.md` — se tilda el pendiente "Renombrar en
  línea desde el explorador".

### Changed — Documentación: README actualizado

- `README.md` — se conserva la visión/problemática/filosofía; se reemplaza el
  stack (decía HTML/CSS/JS/Python, no mencionaba React ni Supabase) y el
  estado del proyecto (decía "en fase de diseño"). Se agrega una sección de
  instalación real (clonar, `npm install`, variables de entorno, migración
  SQL, `npm run dev`) y un resumen del estado técnico actual (qué funciona
  hoy vs. qué queda pendiente).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila sin errores.

### Request original
> Bloque 1 Refactorización [...] Bloque 2 Desarrollo [...] Bloque 3 Documentación.
> Actualizar el archivo README.md del repositorio indicando los pasos para usar el
> proyecto y su estado técnico actual.

---

## [0.7.3] — 2026-09-09

### Added — Editor de hojas: TipTap con Markdown como fuente de verdad (Método AInnovate · FASE 7.5)

**Nota de versión:** TipTap se instaló en **v3** (`3.31.3`), no v2 como decía el doc
original (escrito antes de que saliera v3). Se verificó que `tiptap-markdown@0.9.0`
declara soporte explícito para `@tiptap/core ^3.0.1` antes de seguir. Cambio relevante de
v3: `starter-kit` ahora **incluye `Link`** (antes había que instalarlo aparte) — se
instaló igual por las dudas y se desinstaló al confirmar que duplicaba la extensión.
`TaskList`/`TaskItem` siguen sin venir en `starter-kit`, esos sí son dependencias nuevas
reales.

**Conversión (aislada, ADR-011)**
- `src/lib/markdown/parse.js`, `serialize.js` — el contrato Markdown↔TipTap vive acá. La
  conversión real la hace la extensión `Markdown` de `tiptap-markdown`; estos módulos
  existen para que nada fuera de `lib/markdown/` dependa de ESE detalle (cambiar de
  librería de edición el día de mañana solo toca estos dos archivos).

**Editor**
- `src/components/features/sheetEditor/SheetEditor.jsx` — instancia de TipTap.
  Extensiones: `starter-kit` (Bold/Italic/Strike/Code/CodeBlock/Heading h1-h4/
  BulletList/OrderedList/Blockquote/HorizontalRule/Link) + `TaskList`/`TaskItem`
  (checkboxes) + `Markdown`. `onChange` entrega siempre Markdown ya serializado — quien
  usa el componente nunca ve HTML.
- `src/components/features/sheetEditor/EditorToolbar.jsx` — negrita, itálica, tachado,
  código, H1-H4, listas, checklist, cita, bloque de código, línea horizontal, enlace
  (prompt simple para la URL). Solo botones para lo que Markdown representa sin pérdida.
- `src/index.css` — estilos del contenido (`.sheet-editor .ProseMirror ...`) con los
  tokens del design system existente. No se instaló el plugin de tipografía de Tailwind
  solo para esto (Mandamiento VII: no sumar dependencias fuera de lo necesario).

**Autosave real (reemplaza el guardado manual de la Fase 7.2)**
- `src/hooks/useSheet.js` — el contenido se escribe en la cache local
  (`studree:cache:sheet:<id>`) de forma síncrona en cada cambio, y a Supabase con
  **debounce de ~800ms**. Al cargar una hoja, si hay un borrador local distinto al del
  servidor, gana el borrador (red de seguridad ante un cierre accidental). El título se
  guarda al perder el foco, no en cada tecla. Expone `syncStatus`
  (`idle/saving/saved/error`), visible en `SheetPage.jsx`.
- `src/pages/SheetPage.jsx` — reemplaza el `<textarea>` puente por `SheetEditor` +
  `EditorToolbar`. Usa `key={sheet.id}` para remontar el editor al cambiar de hoja: el
  `content` de TipTap solo se lee al montar, no se re-sincroniza solo.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (430 módulos, ~7,4 s). El bundle creció bastante (TipTap +
  ProseMirror), Vite avisa por tamaño de chunk — no es un error; code-splitting queda
  como optimización futura, no se actúa sobre esto ahora.
- ⚠️ Sin verificación visual en navegador (misma limitación de las fases 7.2-7.4). Este
  editor en particular es el que más se beneficia de una prueba manual real: el
  round-trip Markdown↔TipTap (sobre todo TaskList) no se verificó en runtime.

### Documentación
- `docs/features/sheet-editor.md` — estado a "✅ Implementado" + nota de la versión de
  TipTap (v3, no v2) y de dependencias.
- `docs/01-project-overview.md`, `docs/02-architecture.md` — TipTap v3 en las tablas de
  stack; Fase 7.5 marcada como completada.
- `docs/features/navigation-shell.md` — nota actualizada (`SheetPage` ya no es puente).

### Request original
> genial, sigue con la siguiente fase.

---

## [0.7.2] — 2026-09-09

### Changed — Correlativas opcionales, visible en la UI (no solo en los docs)

El usuario recordó que la decisión de "correlativas opcionales" (registrada en la
v0.6.2, doc-only) tenía que notarse también en la app, no quedar solo escrita.

- `src/pages/CareerMapPage.jsx` — si la carrera no tiene ninguna correlativa cargada, se
  muestra una nota debajo del canvas aclarando que es opcional y que la carrera funciona
  igual como organizador simple (sirve para cursos/capacitaciones sin requisitos).

### Added — Canvas de materia: unidades → temas + panel de hojas (Método AInnovate · FASE 7.4)

**Datos**
- `src/services/sheets.service.js` — `countByTopics(topicIds)`: cuenta hojas por tema en
  una sola consulta trayendo solo `id, topic_id` (nunca `content_md`), para el badge del
  canvas sin arrastrar todas las hojas de la materia (restricción explícita del doc).
- `src/hooks/useSubjectMap.js` — unidades + temas (con conteo de hojas) de una materia,
  con alta/borrado de unidad y de tema. **Reemplaza** a `useUnits.js`/`useTopics.js` de la
  Fase 7.2 (se borraron: quedaban sin otro uso y la arquitectura documentada solo preveía
  `useSubjectMap`, no un hook por tabla).
- `src/lib/graph/dagreLayout.js` — `computeSubjectMapLayout()`: layout `TB` de
  Unidad→Tema. Al ser un árbol ya es un DAG por construcción, no hace falta validar
  ciclos acá (a diferencia del canvas de carrera).

**Canvas (React Flow)**
- `src/components/features/subjectMap/SubjectMap.jsx` — lienzo: unidades arriba, temas
  debajo, posiciones siempre de dagre (ADR-008).
- `UnitNode.jsx` (nombre + nº de temas), `TopicNode.jsx` (nombre + nº de hojas; click abre
  el panel lateral — **el canvas no baja a hoja**, decisión de diseño, no límite temporal).
- `src/components/features/sheets/SheetListPanel.jsx` + `SheetListItem.jsx` — panel de
  hojas del tema elegido. Reutiliza `Drawer.jsx` (ya existía, de la Fase 4) y
  `useSheets.js` (ya existía, de la Fase 7.2) tal cual — **cero piezas de datos nuevas**
  acá, solo la UI que faltaba. "Nueva hoja" crea vacía y abre directo en el editor.
- `src/pages/SubjectMapPage.jsx` — reemplaza las listas puente de la Fase 7.2 por el
  canvas real + el panel; se mantienen los formularios de alta de unidad/tema arriba.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (297 módulos, ~4 s).
- ⚠️ Sin verificación visual en navegador (misma limitación de las fases 7.2/7.3).

### Documentación
- `docs/features/subject-map.md` — estado a "✅ Implementado".
- `docs/features/navigation-shell.md` — nota actualizada (ya no dice que
  `SubjectMapPage` es puente).
- `docs/01-project-overview.md` — Fase 7.4 marcada como completada.

### Request original
> genial todo anda biem, recuerda de poner que sea opcional que una carrera sea con
> correlativas, y avanza a la siguiente fase

---

## [0.7.1] — 2026-09-09

### Added — Canvas de carrera: materias + correlativas (Método AInnovate · FASE 7.3)

**Layout**
- `src/lib/graph/dagreLayout.js` — posiciones calculadas siempre con dagre a partir del
  grafo de correlativas (ADR-008), nunca persistidas. **Solo entran al grafo las
  correlativas de tipo `cursar`**: mezclar `cursar` y `rendir` en un mismo grafo de layout
  podría cerrar un ciclo que la validación no detecta (se valida cada tipo por separado),
  y dagre entra en bucle infinito con un grafo circular (ADR-009). Las de `rendir` se
  dibujan igual como arista punteada, solo no mueven el layout.

**Datos**
- `src/hooks/useCareerMap.js` — materias + correlativas de una carrera, con alta/borrado
  de materia, cambio de estado declarado y alta/borrado de correlativa.

**Canvas (React Flow)**
- `src/components/features/careerMap/CareerMap.jsx` — lienzo: nodos = materias
  (posición de dagre), aristas = correlativas (sólida `cursar`, punteada `rendir`).
  `nodesDraggable={false}` a propósito (ADR-008: el usuario no puede reacomodar nodos).
- `src/components/features/careerMap/SubjectNode.jsx` — nodo con nombre (navega a la
  materia), selector de estado (pendiente/cursando/aprobada — quedaba pendiente de la
  Fase 7.2), candado + motivo si está bloqueada, y acceso a "Correlativas".
- `src/components/features/careerMap/PrerequisiteEditor.jsx` — modal para agregar
  correlativas (elegir materia + tipo `cursar`/`rendir`) y ver/quitar las existentes. Si
  el alta cerraría un ciclo, `prerequisites.service.js` la rechaza y el modal muestra el
  ciclo concreto (ADR-009); no hace falta lógica nueva acá, ya existía.
- `src/pages/CareerMapPage.jsx` — reemplaza la lista puente de la Fase 7.1→7.2 por el
  canvas real + el modal de correlativas.

**Dependencia nueva**
- `@dagrejs/dagre` (ya estaba prevista en `docs/01-project-overview.md` y
  `docs/features/career-map.md` desde la Fase 7.0).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (293 módulos, ~4 s). Aviso de Vite por tamaño de chunk
  (React Flow pesa) — no es un error, queda como posible optimización futura
  (code-splitting), no se actúa sobre esto ahora.
- ⚠️ Sin verificación visual en navegador (misma limitación que la Fase 7.2: esta máquina
  no tiene Chromium headless instalado).

### Documentación
- `docs/features/career-map.md` — estado a "✅ Implementado".
- `docs/01-project-overview.md` — Fase 7.3 marcada como completada.

### Request original
> genial, anda todo excelente, sigue con la siguiente fase.

---

## [0.7.0] — 2026-09-09

### Added — Shell de navegación: explorador + tabs + command palette (Método AInnovate · FASE 7.2)

**Datos (nuevos hooks, mismo patrón que `useCareers`/`useSubjects`)**
- `src/hooks/useUnits.js`, `useTopics.js`, `useSheets.js` — CRUD (crear/renombrar/borrar)
  de unidades, temas y hojas. `units.service.js`/`topics.service.js`/`sheets.service.js`
  ya existían de la Fase 7.1; faltaban los hooks.
- `src/hooks/useSheet.js` — carga y guarda **una** hoja puntual. Guardado **manual**
  (sin debounce ni TipTap todavía — eso es la Fase 7.5), pero ya expone `syncStatus`
  (`idle/saving/saved/error`) para no romper el contrato cuando llegue el autosave real.
- `src/hooks/useExplorerTree.js` — árbol completo Carrera→Materia→Unidad→Tema→Hoja del
  usuario + índice plano para el buscador. Se carga entero de una vez (no de a un nivel
  por click): para uso de estudio personal el volumen de filas es chico, y así el mismo
  árbol alimenta tanto al explorador (jerárquico) como al command palette (búsqueda
  plana) sin pedir datos dos veces.
- `src/hooks/useHotkeys.js` — registro genérico de atajos (`mod+k`, `mod+b`, etc.).

**Shell**
- `src/components/layout/WorkspaceLayout.jsx` — arma el explorador, la barra de tabs, el
  command palette y los atajos globales (`Ctrl+K` abre el palette, `Ctrl+B` muestra/oculta
  el explorador). Deduce a qué carrera pertenece la materia/hoja activa recorriendo el
  árbol (las rutas `/materias/:id` y `/hojas/:id` no llevan el `careerId` en la URL), para
  resaltar y auto-expandir el nodo correspondiente.
- `src/components/layout/TabBar.jsx` — tabs de las hojas abiertas; abrir una ya abierta
  activa la existente en vez de duplicar. Persisten en `studree:ui:tabs`.
- `src/components/features/explorer/` — `Explorer` (buscador local + árbol),
  `ExplorerTree` (render de los 5 niveles, profundidad fija a propósito — ADR-010, sin
  recursión genérica), `ExplorerItem` (fila con chevron/ícono/indentación). El estado de
  expandido persiste en `studree:ui:explorer`.
- `src/components/features/commandPalette/CommandPalette.jsx` — overlay `Ctrl+K` con
  matching de subsecuencia (fuzzy) hecho a mano, sin dependencias nuevas. Busca hojas,
  materias, unidades y temas; cada resultado muestra su ruta jerárquica.
- **Mobile:** el explorador no tiene panel fijo — se abre como `Drawer` (reutiliza el
  componente existente) desde un botón "☰ Explorador", colapsado por defecto. Es un
  requisito real del doc, no cosmético: en táctil el canvas no sirve para navegar, así
  que el explorador tiene que poder reemplazarlo por completo.
- `src/components/layout/AppLayout.jsx` — las rutas del workspace (`/carreras`,
  `/materias`, `/hojas`) ahora ocupan el alto completo debajo del header (sin el
  `max-w-6xl` + padding que usan las páginas simples), para que el shell tenga su propio
  scroll interno.

**Páginas puente nuevas (para que el explorador tuviera a dónde navegar)**
- `src/pages/SubjectMapPage.jsx` — unidades → temas → hojas como listas anidadas con
  CRUD real, todavía sin el canvas de React Flow (Fase 7.4).
- `src/pages/SheetPage.jsx` — título + `<textarea>` de Markdown con guardado manual,
  todavía sin TipTap (Fase 7.5). Ya persiste en `content_md` (ADR-011).
- `src/pages/CareerMapPage.jsx` — las materias ahora enlazan a su `SubjectMapPage`.

**Routing**
- `src/App.jsx` — `WorkspaceLayout` envuelve `/carreras`, `/carreras/:careerId`,
  `/materias/:subjectId` y `/hojas/:sheetId`. `/perfil` queda protegida pero **fuera**
  del shell (no es parte del workspace de estudio).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (123 módulos, ~9 s).
- ⚠️ **Sin verificación visual en navegador**: esta máquina no tiene `chromium-cli` ni
  Playwright instalados y el usuario prefirió probarlo manualmente antes que instalar un
  Chromium headless solo para la prueba. Pendiente de confirmación del usuario.

### Documentación
- `docs/features/navigation-shell.md` — estado a "✅ Implementado"; nota sobre las
  versiones puente de `subject-map.md`/`sheet-editor.md`.
- `docs/features/subject-map.md`, `docs/features/sheet-editor.md` — nota de la versión
  puente ya implementada (qué hooks ya están hechos, qué falta).
- `docs/01-project-overview.md` — Fase 7.2 marcada como completada.

### Request original
> dale termina la fase 7.2, preguntame si necesitas algo importante

---

## [0.6.2] — 2026-09-09

### Changed — Documentación: correlativas opcionales (decisión de producto)

> Solo documentación. El canvas de correlativas (Fase 7.3) todavía no está
> implementado, así que se registra la decisión antes de codearlo.

El usuario aclaró que Studree no es solo para carreras universitarias, también para
cursos y capacitaciones — para esos casos no tiene sentido forzar correlativas.

- `docs/features/career-map.md` — nueva sección **"Las correlativas son opcionales, no
  un requisito"**: cargar correlativas es una acción secundaria ("Editar correlativas"),
  nunca un paso obligatorio al crear una materia. Una carrera sin ninguna correlativa
  cargada es un caso de uso válido (modo "organizador simple"). Se aclara además el paso
  4 del flujo de uso como opcional.
- `docs/DB_SCHEMA.md` — nota junto a "Correlativas: dos tipos distintos" aclarando que
  `prerequisites` es una tabla aparte sin restricción que obligue a tener correlativas;
  una materia sin filas ahí es un caso normal, no un estado incompleto.

No se tocó el esquema SQL ni ningún service: `prerequisites` ya era una tabla opcional
por diseño (sin `NOT NULL` que la fuerce), así que esto es dejar explícito en los docs
un comportamiento que la base ya soportaba, para que la Fase 7.3 se implemente bien
desde el arranque.

### Request original
> me gustaria cambiar lo de que las materias sean correlativas, ya que este proyecto no
> es solo para la universidad sino para cursos y demas, puede servir solo para guardar
> informacion.

---

## [0.6.1] — 2026-08-24

### Added — Sesión anónima (auth sin login)

El usuario pidió no tener que autenticarse con nada por ahora. Como las políticas RLS son
`to authenticated`, sin sesión no funciona nada — así que se usa **Supabase Anonymous
Sign-ins**: la app pide una sesión sola al arrancar, sin email ni contraseña.

Es una sesión **real**: `auth.uid()` devuelve un ID válido y el rol del JWT es
`authenticated`, así que **las políticas RLS del esquema aplican sin modificar una sola
línea de SQL** (verificado, ver abajo).

- `src/components/layout/AuthProvider.jsx` — si no hay sesión, intenta
  `signInAnonymously()` antes de mandar al login. Si el proyecto tiene la opción
  desactivada, falla en silencio y cae al login con email: no rompe nada.
- Se expone `isAnonymous` en el contexto de auth.
- `src/components/layout/Header.jsx` — **se oculta el botón "Salir" en sesión anónima**:
  no hay credencial con la que volver a entrar, así que cerrar sesión dejaría los datos
  inaccesibles para siempre. Era una pérdida de datos a un click.

### Limitación conocida
Los datos de una sesión anónima quedan atados al navegador. Limpiar los datos del sitio o
abrir la app en otro navegador da un usuario anónimo nuevo; las filas anteriores quedan
huérfanas (no borradas, pero inaccesibles). Antes de un uso real conviene convertir la
cuenta anónima agregándole email y contraseña — `LoginPage` ya existe para eso.

### Verificación (Mandamiento X) — 28/28 contra la base real

| Bloque | Verificado |
|--------|-----------|
| Esquema | Las 6 tablas existen y se consultan |
| RLS | `INSERT` sin sesión rechazado (Postgres `42501`) |
| Sesión anónima | Se obtiene sin credenciales; `is_anonymous=true`; rol `authenticated` |
| `default auth.uid()` | El cliente no manda `user_id` y Postgres lo completa correcto |
| CHECKs | Rechazan `status` inválido, autocorrelativa, `kind` inválido y nombre vacío |
| Ciclos (ADR-009) | Se detecta y **rechaza antes de escribir**: `Algebra → Analisis II → Analisis I → Algebra`; se confirma que la fila no llegó a la base |
| `UNIQUE` | Correlativa duplicada rechazada |
| Estado derivado | Con datos reales: `Algebra` aprobada, `Analisis I` pendiente, `Analisis II` **bloqueada por Analisis I** |
| Jerarquía | Alta de Unidad → Tema → Hoja; Markdown se guarda intacto |
| Trigger | `updated_at` se actualiza solo en cada `UPDATE` |
| Cascada | Borrar la carrera arrasa materias, unidades, temas, hojas y correlativas |
| **Aislamiento** | **Un usuario NO ve las carreras de otro** (dos sesiones anónimas simultáneas) |

- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (98 módulos, ~3,3 s).
- Smoke test HTTP sobre el build: `/` → 200, `/logo.jpg` → 200.
- Todos los datos de prueba se eliminaron al terminar (quedan 0 carreras).

### Request original
> no podes desactivar el OAuth, por ahora no me quiero logear a nada

---

## [0.6.0] — 2026-08-24

### Added — Modelo de datos, validación de ciclos y auth (Método AInnovate · FASE 7.1)

**Lógica pura (verificada con 26 casos)**
- `src/lib/graph/validateDag.js` — `wouldCreateCycle()` (rechaza correlativas que cierren
  un ciclo, ADR-009), `findCycle()` (DFS de 3 colores como red de seguridad) y
  `formatCycle()` (traduce el ciclo a nombres legibles). **DFS iterativa**, no recursiva:
  verificada con una cadena de 500 materias sin desbordar la pila.
- `src/lib/graph/subjectStatus.js` — `computeSubjectStates()` deriva `bloqueada` (nunca se
  persiste), `describeBlockReason()` dice **qué materias faltan** y
  `computeCareerProgress()`.

**Modelo y constantes**
- `src/types/models.js` — **reescrito**: Career, Subject, Prerequisite, Unit, Topic, Sheet,
  `ServiceResult`, `SyncStatus`. Corrige la desincronización que tenía con `DB_SCHEMA.md`.
- `src/constants/subjectStatus.js`, `src/constants/prerequisiteKinds.js` — nuevos.
- `src/constants/storageKeys.js` — reescrito: prefijo de cache + preferencias de UI.
- `src/lib/id.js` — ahora genera **UUID v4**. El formato corto anterior
  (`timestamp-random`) no era un UUID válido y Postgres lo habría rechazado.

**Capa de datos (Supabase + cache optimista, ADR-007)**
- `src/services/cache.service.js` — reemplaza a `storage.service.js`. Incluye
  `clearAllCache()`, que se ejecuta al cerrar sesión para que la cache de un usuario no
  quede visible para el siguiente en el mismo navegador.
- `src/services/crudService.js` — **fábrica** con el ciclo optimista (escribe en cache →
  manda a Supabase → revierte si falla) y `translateError()`. Evita repetir esa lógica
  seis veces.
- `careers` · `subjects` · `units` · `topics` · `sheets` · `prerequisites``.service.js`.
  `prerequisites` es el único con lógica propia: valida el DAG **antes** de escribir y
  devuelve el ciclo concreto en el mensaje de error.

**Autenticación (email + contraseña; sin OAuth por decisión del usuario)**
- `src/hooks/useAuth.js` + `src/components/layout/AuthProvider.jsx` — separados en dos
  archivos para no romper Fast Refresh (`react-refresh/only-export-components`).
- `src/components/layout/RequireAuth.jsx` — guard de rutas.
- `src/pages/LoginPage.jsx` — entrar / crear cuenta, con errores traducidos.
- Se eligió contraseña sobre magic link porque el SMTP por defecto de Supabase está
  limitado a pocos mails por hora, lo que haría muy incómodo el desarrollo.

**Workspace (base)**
- `src/pages/CareersPage.jsx` + `src/hooks/useCareers.js` — alta, listado y borrado de
  carreras.

### Removed — Capa de datos y UI del modelo viejo

Al reemplazar `subjects.service.js` las dos capas no podían convivir bajo el mismo nombre.
Se retiraron 23 archivos que operaban sobre el modelo abandonado (`Folder → Subject →
TreeNode → Resource` en localStorage): services `folders`/`nodes`/`resources`/`storage`,
hooks `useFolders`/`useSubjects`/`useConceptMap`/`useResources`, páginas `FoldersPage`/
`FolderPage`/`SubjectMapPage`, los componentes de `folders`/`subjects`/`conceptMap`/
`resources`, `lib/treeLayout.js` (jubilado por ADR-008) y `constants/resourceTypes.js`.

> Recuperables desde git si hiciera falta consultarlos.

### Changed
- `src/constants/routes.js` — rutas nuevas (`/entrar`, `/carreras`, `/hojas/:sheetId`);
  se retiran `/carpetas`.
- `src/App.jsx`, `src/main.jsx`, `src/components/layout/Header.jsx`,
  `src/pages/HomePage.jsx` — rewiring a las rutas nuevas + estado de sesión en el header.
- `docs/02-architecture.md`, `docs/API_DOCS.md`, `docs/DB_SCHEMA.md` — estructura, ruta
  `/entrar`, rutas protegidas, fábrica CRUD y esquema de claves de cache.

### Verificación (Mandamiento X)
- **26/26 casos** de la lógica de grafos en verde (ciclos directos, cadenas, diamantes,
  componentes desconectados, correlativas huérfanas, `rendir` que no bloquea, cadena de
  500 nodos).
- Conexión a Supabase verificada: URL y `anon key` válidas (la API responde).
- `npm run lint` — sin errores **ni warnings**.
- `npm run build` — compila (98 módulos, ~2,8 s).
- ⚠️ **Sin verificación end-to-end**: las tablas todavía no existen en la base.

### Bloqueante para el usuario
Falta aplicar `supabase/migrations/0001_init.sql` desde **Supabase Dashboard → SQL
Editor**. Hasta entonces las 6 tablas no existen y cualquier consulta falla. La `anon key`
no puede crear tablas por diseño, así que este paso es manual.

### Request original
> puedes seguir, ya tienes acceso a mi base de datos en supabase

---

## [0.5.1] — 2026-08-24

### Fixed — El logo no cargaba en el header (Método AInnovate · FASE 7.2, parcial)

**Causa real** (no era una ruta mal escrita):
1. `src/components/layout/Header.jsx` tenía el emoji 🌳 **escrito literal en el JSX** —
   el logo nunca se referenciaba desde ningún lado.
2. **No existía la carpeta `public/`**, así que Vite no tenía de dónde servir el archivo.
3. El logo real estaba en `assets/Logo.jpg`, en la raíz del repo: una ruta que Vite
   **no sirve** ni copia al build.

**Solución**
- `public/logo.jpg` (**nuevo**) — versión optimizada del logo: recorte cuadrado que quita
  el margen sobrante y reescalado a 256 px. **De 5,3 MB (6250×6250) a 7,7 KB**, ~99,9 %
  menos. Se descartó PNG (66 KB para el mismo tamaño): la imagen no necesita
  transparencia, así que JPEG es el formato correcto.
- `src/components/layout/Header.jsx` — el emoji se reemplaza por `<img src="/logo.jpg">`
  de 28 px (32 px en `sm:`), con `rounded-lg` porque el JPEG tiene fondo opaco propio y
  sobre el fondo oscuro funciona como *app icon*, no como imagen recortada.
  Lleva `width`/`height` explícitos para reservar el espacio y evitar *layout shift*, y
  `alt=""` por ser decorativo (el nombre "Studree" ya está en texto al lado).
- `index.html` — se descomenta el `<link rel="icon">`, que ya apuntaba a `/logo.jpg`.

**Nota:** `assets/Logo.jpg` se deja intacto como archivo fuente de alta resolución.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (235 módulos, ~2,7 s) y copia `dist/logo.jpg`.
- **Runtime verificado**: `npm run preview` + petición HTTP a `/logo.jpg` →
  `200 · image/jpeg · 7875 bytes`.

### Request original
> El logo no está carga (se ve un emoji de placeholder en el header) [...] revisar que el
> archivo esté en `/public`

---

## [0.5.0] — 2026-08-24

### Added — Documentación del rediseño de navegación (Método AInnovate · FASE 7.0)

> **Solo documentación. No se tocó una línea de código de la app** ni se instalaron
> dependencias. Es la fase "documentar primero" del método, previa a implementar.

**ADRs nuevos (`docs/02-architecture.md`)**
- **ADR-007** — Supabase como fuente de verdad; `localStorage` pasa a ser cache optimista.
  *Reemplaza a ADR-003.*
- **ADR-008** — Auto-layout con dagre; **las coordenadas `x`/`y` no se persisten**.
  *Reemplaza a ADR-006.*
- **ADR-009** — Validación de ciclos (DAG) **al guardar**, no al renderizar.
- **ADR-010** — Jerarquía fija de 5 niveles con entidades explícitas
  (Carrera → Materia → Unidad → Tema → Hoja).
- **ADR-011** — TipTap como editor, **Markdown como fuente de verdad** del contenido.

**Docs de features nuevos**
- `docs/features/navigation-shell.md` — explorador tipo VSCode, tabs y command palette (`Ctrl+K`).
- `docs/features/career-map.md` — canvas de materias + correlativas (`cursar` / `rendir`), estados y bloqueo.
- `docs/features/subject-map.md` — canvas de unidades → temas + panel lateral de hojas.
- `docs/features/sheet-editor.md` — editor TipTap con persistencia en Markdown.
- `docs/features/markdown-export.md` — export a `.md` único (prioridad 1) y a `.zip` (prioridad 2).

### Changed
- `docs/DB_SCHEMA.md` — **reescrito**: modelo nuevo de 5 tablas + `prerequisites` con
  `kind` (`cursar`/`rendir`), SQL completo de Supabase con `ON DELETE CASCADE`, estado
  `bloqueada` como valor **derivado** (no persistido) y claves de cache nuevas.
- `docs/API_DOCS.md` — reescrita la capa de acceso a datos: services contra Supabase,
  contrato común, flujo optimista y normalización de errores.
- `docs/01-project-overview.md` — stack actualizado (Supabase, dagre, TipTap) y Fase 7
  con sus 7 sub-fases.
- `docs/02-architecture.md` — estructura de carpetas, flujo de datos (cache → Supabase),
  tabla de rutas nueva (`/carreras`, `/hojas/:sheetId`) y sección del shell.
- `docs/features/concept-map.md` — marcado como **reemplazado** por `subject-map.md`.
- `CLAUDE.md` — tabla de lookup ampliada + bloque "Reglas del rediseño".

### Decisiones del usuario registradas
- Modelo de datos: **entidades explícitas** (no `TreeNode` con `level`).
- Datos existentes: **empezar limpio**, sin migración desde `localStorage`.
- Dependencias y carpetas: aprobadas **fase por fase**, no todas de entrada.

### Verificación (Mandamiento X)
- Sin cambios de código → no aplica `build` / `lint`.
- Revisión de consistencia entre `DB_SCHEMA.md`, `02-architecture.md` y los docs de features.

### Pendiente detectado (a resolver al implementar)
- `src/types/models.js` está **desincronizado** de `DB_SCHEMA.md` (le falta `Folder`,
  le falta `Subject.folderId`, y define `TreeNode.type` en lugar de `completed`).
  Se corrige al reescribir el modelo en la Fase 7.1.
- **El logo no carga**: `Header.jsx` tiene el emoji 🌳 escrito literal, no existe la
  carpeta `public/` y `assets/Logo.jpg` (5,3 MB) está fuera de lo que Vite sirve.
  Se arregla en la Fase 7.2.

### Request original
> Quiero rediseñar la navegación del proyecto [...] Jerarquía: Carrera → Materia →
> Unidad → Tema → Hoja [...] Proponeme el plan de archivos/componentes antes de escribir
> código.

---

## [0.4.1] — 2026-08-24

### Added — Conexión a Supabase preparada (Método AInnovate · FASE 7.1, parcial)

- `.env.local` (**no versionado**) — creado con `VITE_SUPABASE_URL` y
  `VITE_SUPABASE_ANON_KEY` listas para completar, con instrucciones de dónde obtenerlas.
- `.env.example` — template versionado con las mismas variables (sin valores) y la
  advertencia sobre `anon key` vs `service_role key`.
- `src/services/supabase.client.js` — instancia única del cliente de Supabase. Expone
  `supabase`, `isSupabaseConfigured` y `getSupabase()`. Si faltan las variables de
  entorno **no rompe la app**: avisa por consola y `getSupabase()` lanza un error
  explicativo.
- `supabase/migrations/0001_init.sql` — esquema inicial completo según
  `docs/DB_SCHEMA.md`: tablas `careers`, `subjects`, `prerequisites`, `units`,
  `topics`, `sheets`; cascadas `ON DELETE CASCADE`; índices; trigger de `updated_at`;
  y **RLS activado con políticas por `auth.uid()` en las 6 tablas**.
  Las columnas `user_id` llevan `default auth.uid()`, así el cliente nunca las manda
  (como exige `docs/API_DOCS.md`).
- Dependencia nueva: `@supabase/supabase-js`.

### Changed
- `docs/02-architecture.md` — tabla de Variables de Entorno ampliada con las dos
  variables de Supabase y la aclaración de que la `anon key` es pública por diseño
  (lo que protege es RLS).
- `docs/03-security.md` — nueva sección **"Supabase — claves y RLS"** (tabla
  `anon` vs `service_role`, reglas de uso, rotación de claves) y dos ítems nuevos en el
  checklist de seguridad.

### Notas
- **No se migró ningún service todavía.** La app sigue funcionando contra
  `localStorage` con el modelo viejo (`folders/subjects/nodes/resources`). La migración
  a los services nuevos es la Fase 7.1 completa.
- **Pendiente del usuario para que la conexión funcione:**
  1. Completar los valores en `.env.local`.
  2. Correr `supabase/migrations/0001_init.sql` en el SQL Editor de Supabase.
  3. **Activar Supabase Auth**: el esquema exige `auth.uid()`, sin sesión iniciada las
     políticas RLS no devuelven ni aceptan ninguna fila (ADR-007).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila sin errores.
- `.env.local` verificado como ignorado por git (`git check-ignore`).

### Request original
> Creame los datos .env para cargar las claves de supabase para que conectes la base de
> datos a este proyecto

---

## [0.4.0] — 2026-08-10

### Changed — Adaptación mobile / responsive (Método AInnovate · FASE 5, parcial)

- `src/components/layout/Header.jsx` — nav y logo con tamaños/paddings responsive
  (`px-2/py-1.5 text-xs` en mobile → `sm:px-3 text-sm`) para que quepan en pantallas
  angostas sin desbordar.
- `src/pages/FoldersPage.jsx`, `src/pages/FolderPage.jsx`, `src/pages/SubjectMapPage.jsx`
  — encabezados (título + botón de acción) pasan de una fila fija a `flex-col` en mobile
  y `sm:flex-row` en desktop, evitando que se aprieten con nombres largos.

### Fixed
- `src/components/features/folders/FolderCard.jsx`,
  `src/components/features/subjects/SubjectCard.jsx`,
  `src/components/features/conceptMap/TopicNode.jsx` — los botones de editar/eliminar
  (y las acciones del nodo del mapa) dependían de `opacity-0 group-hover:opacity-100`,
  por lo que eran invisibles e inutilizables en dispositivos táctiles (sin estado
  `:hover`). Ahora son visibles por defecto (`opacity-100`) y solo se ocultan hasta el
  hover a partir de `sm:` (desktop con mouse). Se agrandó levemente el área táctil
  (`px-1.5` → `p-1.5`).
- `docs/01-project-overview.md` — Fase 5 marcada como en progreso (responsive
  completado; buscador y perfil siguen pendientes).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (235 módulos, ~15 s).
- Verificación visual: probado en viewport mobile (DevTools responsive mode).

### Request original
> haz el A, adaptalo para mobiles

---

## [0.3.0] — 2026-06-28

### Added — Recursos por Tema (Método AInnovate · FASE 4)

- `src/components/features/resources/` — `ResourcePanel` (drawer), `ResourceItem`, `ResourceFormModal`.
- `src/components/ui/Drawer.jsx` — panel lateral genérico reutilizable.
- `src/services/resources.service.js` — CRUD de recursos + cascada por nodo.
- `src/hooks/useResources.js` — estado + acciones de los recursos de un nodo.
- `src/constants/resourceTypes.js` — tipos de recurso (nota / enlace / video / archivo).
- Recursos por tema: notas de texto y enlaces (videos, archivos como URL). **Sin subir
  binarios** (coherente con localStorage / ADR-003).

### Changed
- `src/services/nodes.service.js` — borrado en cascada de los recursos al borrar nodos.
- `src/components/features/conceptMap/TopicNode.jsx` — badge 📎 + botón para abrir recursos.
- `src/components/features/conceptMap/ConceptMap.jsx` — pasa `onOpenResources` y `resourceCounts`.
- `src/pages/SubjectMapPage.jsx` — panel de recursos por nodo + conteo por nodo.
- `docs/DB_SCHEMA.md` — `Resource` marcado como implementado + reglas de cascada.
- `docs/02-architecture.md`, `docs/features/concept-map.md`, `docs/01-project-overview.md` (Fase 4 ✅).
- Tablas de lookup de `CLAUDE.md` y `.windsurfrules`.

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (235 módulos, ~2.4 s).
- Verificación visual de runtime: pendiente (correr `npm run dev`).

### Request original
> sigue con la siguiente fase

---

## [0.2.0] — 2026-06-28

### Added — Carpetas, Materias y Mapa Conceptual (Método AInnovate · FASES 2 y 3)

> Esta entrega cubrió dos fases del roadmap en una sola iteración (a pedido): la Fase 2
> (carpetas + materias) y la Fase 3 (mapa conceptual estilo Obsidian / híbrido).

**Organización (carpetas + materias)**
- `src/pages/FoldersPage.jsx` — lista de carpetas (carreras/cursos) con alta/edición/borrado.
- `src/pages/FolderPage.jsx` — materias de una carpeta, con barra de progreso y breadcrumb.
- `src/components/features/folders/` — `FolderCard`, `FolderFormModal`.
- `src/components/features/subjects/` — `SubjectCard`, `SubjectFormModal`.
- `src/services/folders.service.js`, `subjects.service.js` — CRUD con borrado en cascada.
- `src/hooks/useFolders.js`, `useSubjects.js` — estado + acciones.

**Mapa conceptual (estilo Obsidian / híbrido)**
- `src/pages/SubjectMapPage.jsx` — lienzo del mapa + toolbar + progreso.
- `src/components/features/conceptMap/` — `ConceptMap` (React Flow), `TopicNode`, `TopicFormModal`.
- `src/services/nodes.service.js` — CRUD de temas con cascada de descendientes.
- `src/hooks/useConceptMap.js` — estado del grafo, progreso y auto-layout.
- `src/lib/treeLayout.js` — auto-layout jerárquico (híbrido con drag libre, ADR-006).

**UI base y utilidades**
- `src/components/ui/` — `Button`, `Modal`, `TextField`, `ConfirmDialog`, `EmptyState`, `ColorPicker`.
- `src/lib/id.js` — generación de IDs.
- `src/constants/palette.js` — paleta de colores; `routes.js` y `storageKeys.js` ampliados.

### Changed
- `src/App.jsx` — rutas nuevas (`/carpetas`, `/carpetas/:folderId`, `/materias/:subjectId`).
- `src/components/layout/Header.jsx` — nav: Inicio · Carpetas · Perfil.
- `src/pages/HomePage.jsx` — CTA hacia las carpetas.
- `docs/DB_SCHEMA.md` — añadido `Folder`; `Subject.folderId`; `TreeNode.completed`/`position`.
- `docs/02-architecture.md` — estructura real, ADR-006 y tabla de rutas.
- `docs/01-project-overview.md` — Fases 2 y 3 marcadas como completadas.
- Tablas de lookup de `CLAUDE.md` y `.windsurfrules`.

### Removed
- `src/pages/SubjectsPage.jsx` y `src/pages/ConceptMapPage.jsx` (placeholders del andamiaje, reemplazados).

### Verificación (Mandamiento X)
- `npm run lint` — sin errores ni warnings.
- `npm run build` — compila (228 módulos, ~2.4 s).
- Verificación visual de runtime: pendiente (correr `npm run dev`).

### Request original
> AVANZA CON LA FASE 2 [...] te agregué un ejemplo de interfaz en la carpeta design,
> quiero que se parezca a Obsidian el mapa, poder tener una carpeta por carrera/cursos
> y ahí adentro dividido en materias.

---

## [0.1.0] — 2026-06-28

### Added — Setup Inicial (Método AInnovate · FASE 1)

**Documentación base (`docs/`)**
- `docs/01-project-overview.md` — Visión, público, stack, estado, identidad visual.
- `docs/02-architecture.md` — Estructura de carpetas, sistema de estilos (Tailwind),
  flujo de datos, convenciones, tipado con JSDoc y 5 ADRs.
- `docs/03-security.md` — Seguridad para app de solo frontend, reglas sobre `VITE_*`
  y `localStorage`, checklist de deploy.
- `docs/04-deployment.md` — Placeholder de deploy (Vercel/Netlify/GitHub Pages).
- `docs/DB_SCHEMA.md` — Modelo de datos lógico en `localStorage` (Subject, TreeNode,
  Resource, Settings) con diagrama Mermaid y typedefs JSDoc.
- `docs/API_DOCS.md` — Template de API (sin backend aún; documenta los services).
- `docs/SKILLS.md` — Registro de skills y MCP servers disponibles en el entorno.

**Reglas para IA (multi-IDE)**
- `CLAUDE.md`, `.windsurfrules`, `.cursorrules`, `.clinerules`,
  `.github/copilot-instructions.md`, `.aider.conf.yml` — Mismas reglas (12 Mandamientos,
  4 Leyes, tabla de lookup) adaptadas al stack real.

**Andamiaje del proyecto (paso 1.9)**
- `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`,
  `eslint.config.js` — Configuración de React + Vite + Tailwind + ESLint.
- `index.html` + `src/` — Estructura base: `main.jsx`, `App.jsx`, `index.css`,
  `pages/`, `components/{ui,layout,features}/`, `hooks/`, `services/`, `lib/`,
  `constants/`, `types/`.
- `.env.example` — Variables de entorno (template, sin secretos).
- `.gitignore` — Ignora `node_modules`, `dist`, `.env*`, etc.

### Decisiones tomadas (ver ADRs en `docs/02-architecture.md`)
- React + Vite (ADR-001), JavaScript + JSDoc en vez de TypeScript (ADR-002),
  persistencia en `localStorage` sin backend aún (ADR-003), TailwindCSS (ADR-004),
  React Flow para árboles conceptuales (ADR-005).
- Identidad visual: modo oscuro + acento **verde** (resuelve conflicto verde/violeta
  a favor del readme).

### Verificación (Mandamiento X)
- `npm install` — 345 paquetes instalados sin errores.
- `npm run build` — compila (203 módulos, ~3 s).
- `npm run lint` — sin errores ni warnings.

### Request original
> Lee el archivo METODO_AINNOVATE.md completo y sigue las instrucciones de la FASE 1.
> La info de mi proyecto está en: readme.md.
