# Tasks

## 1. Línea base

- [x] 1.1 Registrar el estado de partida en la descripción de la PR: salida resumida de `npm audit` (6 vulnerabilidades: 3 altas, 3 moderadas), número de páginas y avisos de `npm run build`, y resultados de `npm run test:unit`. Se verifica porque la PR contiene esas cifras de antes.

## 2. Actualización de dependencias

- [x] 2.1 En `package.json`, fijar las versiones exactas indicadas en `proposal.md`: `astro` 7.4.14, `@astrojs/starlight` 0.43.2, `@astrojs/sitemap` 3.7.7, `@astrojs/check` 0.9.12, `@playwright/test` 1.65.2, `vitest` 5.1.2, `@fontsource/ibm-plex-mono` 5.3.2 y `@fontsource/ibm-plex-sans` 5.3.1. No tocar `typescript`, el rango de `sharp` ni `@axe-core/playwright` (sigue en 4.13.0, design.md D6). Añadir `"overrides": { "@astrojs/astro2tsx": "0.1.5" }` (design.md D5). Ejecutar `npm install` para regenerar `package-lock.json`. Se verifica con `npm ls --depth=0`, que muestra esas versiones sin errores.
- [x] 2.2 Ejecutar `npm audit`. Se verifica cuando informa de 0 vulnerabilidades altas y 0 moderadas. Si alguna transitiva persiste, documentar el caso en `design.md` (D2) antes de recurrir a `overrides`.

## 3. Compatibilidad con Starlight 0.43 y Astro 7.4

- [x] 3.1 Añadir `scopedStyleStrategy: "where"` en `astro.config.mjs`, con un comentario que remita al cambio de Starlight 0.43.0 (design.md D1). Se verifica cuando el CSS generado en `dist/` usa selectores `:where(.astro-…)` y no `[data-astro-cid-…]` (comprobar con `rg` sobre `dist/_astro/*.css` tras `npm run build`).
- [x] 3.2 Actualizar la versión de Starlight citada en `docs/proyecto/02-adr-0001-stack.md:41` a `0.43.2` (design.md D4). Se verifica cuando `rg -n "0.42.5" docs/proyecto/02-adr-0001-stack.md` no devuelve resultados. El ADR-0002 (`08-adr-0002-overrides.md:5`) conserva 0.42.5 porque es el contexto histórico de esa decisión.
- [x] 3.3 Si el build, `astro check` o los tests fallan por los cambios de comportamiento de Astro 7.4.5 o 7.4.14 (nombres de etiqueta dinámicos o escapado de valores que no son cadenas), corregir el componente afectado sin cambiar su HTML de salida. Se verifica con los comandos de la tarea 4.1 en verde. Si no hace falta ninguna corrección, marcar la tarea indicando «sin cambios». **Sin cambios**: ningún fallo procede de esos cambios de comportamiento.

## 4. Verificación integral

- [ ] 4.1 Ejecutar `npm run build`, `npx astro check`, `npm run test:unit`, `npm run test:e2e`, `npm run scenarios:check` y `openspec validate --all --strict --no-interactive`. Se verifica cuando todos terminan en verde y el build genera el mismo número de páginas que en la línea base (1.1), sin avisos nuevos.
- [ ] 4.2 Revisión visual manual con `npm run preview`, en modo claro y oscuro, de la portada (Hero), una guía con banner de progreso y caja «Comandos de esta página» (ancho de escritorio y por debajo de `lg`), `/como-se-hizo/` y `/manual`. Comprobar también el selector de tema, la búsqueda (Pagefind) y los `<Aside>`. Se verifica cuando la PR anota «sin diferencias» o lista las diferencias encontradas y su corrección.
- [ ] 4.3 Comprobar en Vercel la versión de Node.js del proyecto. Es una acción manual. Se verifica cuando es ≥ 22.23.4 y el despliegue de preview de la PR construye y sirve el sitio.

## Workflow follow-up

- Pasar el subagente `spec-verifier` y archivar con `/openspec-archive-change`. El change declara `skip_specs: true`, así que no modifica `openspec/specs/`.
- Abrir un ítem aparte para la violación `label-content-name-mismatch` del botón de búsqueda de Starlight y para la subida de `@axe-core/playwright` a 4.14 (design.md D6).
- Retirar el `overrides` de `@astrojs/astro2tsx` cuando una versión posterior lo haga innecesario (design.md D5).
- Marcar P0-01 como cerrado en `mejorasfable.md` con el nombre del change o el número de PR.
