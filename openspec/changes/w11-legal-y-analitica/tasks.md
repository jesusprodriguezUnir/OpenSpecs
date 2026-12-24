# Tasks

## 1. Página de privacidad

- [x] 1.1 Crear `src/content/docs/legal/privacidad.md` con los `h2` Responsable (webdespega, con enlace a `https://webdespega.com/` como contacto), Datos que tratamos, Finalidad, Base jurídica, Destinatarios, Conservación, Derechos y Cookies
- [x] 1.2 Tests en `tests/e2e/legal.spec.ts`: "Scenario: Privacidad publicada con sus secciones" y "Scenario: Privacidad identifica al responsable"

## 2. Pie con privacidad y crédito

- [x] 2.1 Crear `src/components/overrides/Footer.astro`, que envuelve el `Footer` por defecto y añade una barra con el enlace a `/legal/privacidad/` y el crédito "Diseño y desarrollo web: webdespega.com" según la skill `webdespega-credit`, y registrarlo en `astro.config.mjs`
- [x] 2.2 Tests: "Scenario: Crédito en el pie", "Scenario: Crédito sin nofollow", "Scenario: Sin página de aviso legal", "Scenario: Pie con enlace a privacidad en una guía", "Scenario: Pie con enlace a privacidad en la landing", "Scenario: Pie con enlace a privacidad en la página 404" y "Scenario: Páginas legales fuera del sidebar"

## 3. Sin analítica

- [x] 3.1 Retirar de la opción `head` de Starlight el bloque `window.va` y el script `/_vercel/insights/script.js` (en la PR de `w21-mejora-integral`)
- [x] 3.2 Tests: "Scenario: Sin script de analítica", "Scenario: Privacidad sin analítica" y "Scenario: Sin scripts externos"

## 4. Sin cookies

- [x] 4.1 Tests en `tests/e2e/legal.spec.ts` que recorren `/`, `siteMapSlugs` y las páginas legales en un contexto limpio: "Scenario: Ninguna página establece cookies", "Scenario: Cookies tras interactuar con búsqueda y tema", "Scenario: Solo almacenamiento exento" y "Scenario: Sin banner de cookies"

## 5. Cierre

- [x] 5.1 `npm run build`, `npx astro check` y `openspec validate --all --strict --no-interactive` en verde
