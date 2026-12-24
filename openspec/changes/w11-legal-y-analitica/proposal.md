Roadmap: 11 · docs/proyecto/04-roadmap-de-changes.md

## Why

> **Actualización del 24/12/2026.** El autor decide retirar Vercel Web Analytics. El script nunca llegó a medir (`/_vercel/insights/script.js` respondía 404 en producción) y su retirada se hace en la PR de `w21-mejora-integral`. Este change conserva su nombre, pero ya no incluye analítica.

El sitio lo firma webdespega, y la autoría tiene que ser visible. Además, el hosting (Vercel) genera logs, por lo que el RGPD (art. 13) obliga a informar del tratamiento. Hoy no existe ninguna página legal.

## What Changes

- Crédito de autoría en el pie de todas las páginas: "Diseño y desarrollo web: webdespega.com", que enlaza a la web de webdespega. Por decisión del autor, sustituye a la página de aviso legal.
- Nueva página `/legal/privacidad/` que informa de los logs del hosting. Indica como responsable a webdespega y su web como vía de contacto, además de la finalidad, la base jurídica, los destinatarios y los derechos.
- Enlace a privacidad en el pie de todas las páginas (override de `Footer`, permitido por las convenciones).
- Sin analítica: ninguna página carga scripts de medición.
- Sin banner de cookies: el criterio queda documentado en `design.md`.
- Test E2E que falla si alguna página del sitio establece cookies o escribe en el almacenamiento del navegador fuera de lo exento.

**JavaScript de cliente, terceros y almacenamiento (impacto LSSI-CE/RGPD)**: no añade scripts, terceros ni cookies. El único almacenamiento en el navegador sigue siendo la preferencia de tema de Starlight en `localStorage`, que está exenta (art. 22.2 LSSI-CE).

## Capabilities

### New Capabilities
- `legal`: crédito de autoría, página de privacidad y su enlace desde el pie, la ausencia de analítica y la garantía de que el sitio no establece cookies. Es un dominio ya permitido en `openspec/config.yaml`.

### Modified Capabilities
- Ninguna. La CSP vigente (`'self'`) no cambia.

## Fuera de alcance

- Página de aviso legal con los datos identificativos del titular (LSSI-CE art. 10). El autor decide no publicarla por ahora y asume el riesgo de incumplimiento si el sitio se considera actividad económica.
- Banner o gestor de consentimiento de cookies.
- Analítica de cualquier tipo. Añadirla exige un change nuevo y revisar la página de privacidad.
- Formularios de contacto o cualquier otra recogida de datos personales.
- Versión en inglés de las páginas legales.
- Página de política de cookies separada: no hay cookies que listar, y el criterio se explica dentro de la página de privacidad.

## Impact

- Contenido nuevo en `src/content/docs/legal/` (fuera del sidebar).
- Nuevo override `src/components/overrides/Footer.astro` y su registro en `astro.config.mjs`.
- Nuevos tests en `tests/e2e/legal.spec.ts`.

## Preguntas abiertas

- ¿Las páginas legales deben aparecer en el sitemap? Se propone que sí (son públicas e indexables), salvo indicación en contra.
