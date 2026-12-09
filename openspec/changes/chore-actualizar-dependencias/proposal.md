Fuera de roadmap: ítem P0-01 de la auditoría del 2026-11-16 (vulnerabilidades en dependencias)

# Proposal

## Why

`npm audit` informa hoy (2026-12-09) de 6 vulnerabilidades: 3 altas (`undici`, `vite`, `zod`, transitivas) y 3 moderadas (`astro` directa, `fast-uri`, `postcss-selector-parser`). La de `astro` incluye un XSS por inyección de atributos en nombres de etiqueta dinámicos. Todas tienen arreglo disponible sin cambio de versión mayor, y el retraso crece con cada versión publicada (`astro` va ya por la 7.4.14).

## What Changes

- Subir las dependencias fijadas a su última versión publicada dentro de la misma línea mayor:
  - `astro` 7.3.5 → 7.4.14 (corrige la vulnerabilidad moderada directa).
  - `@astrojs/starlight` 0.42.5 → 0.43.2.
  - `@astrojs/sitemap` 3.7.4 → 3.7.7 y `@astrojs/check` 0.9.10 → 0.9.12.
  - `@playwright/test` 1.63.0 → 1.65.2. `@axe-core/playwright` se queda en 4.13.0 (design.md D6).
  - `vitest` 5.0.3 → 5.1.2.
  - `@fontsource/ibm-plex-mono` 5.3.0 → 5.3.2 y `@fontsource/ibm-plex-sans` 5.3.0 → 5.3.1.
- Regenerar `package-lock.json` para que las dependencias transitivas vulnerables (`undici`, `vite`, `zod`, `fast-uri`, `postcss-selector-parser`) resuelvan a versiones corregidas.
- Mantener versiones exactas, sin rangos, tal como fija el ADR-0001.
- Fijar `@astrojs/astro2tsx` en 0.1.5 con `overrides`, porque la 0.1.6 rompe `astro check` (design.md D5).
- Neutralizar los dos cambios incompatibles detectados en los changelogs para que el sitio construido no cambie:
  - **BREAKING (Starlight 0.43.0)**: Starlight deja de forzar la estrategia de estilos con ámbito `where` y pasa a la `attribute` de Astro, que aumenta la especificidad y no propaga el ámbito al pasar `class` a un componente hijo. Afecta a los overrides y a `ComandosPagina`, que recibe `class` desde `PageTitle`.
  - **BREAKING (Astro 7.4.0 y 7.4.2)**: la versión mínima de Node.js sube a 22.23.4.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

Ninguna. El change no altera ningún comportamiento observable del sitio construido (HTML, cabeceras, URLs, resultado del build), así que declara `skip_specs: true` en `.openspec.yaml`, de acuerdo con `docs/proyecto/05-convenciones.md` («Actualizaciones de dependencias: change sin delta specs»). Las specs existentes y sus tests E2E sirven de red de regresión.

## Impact

- Ficheros: `package.json`, `package-lock.json` y, según la opción elegida en el diseño, `astro.config.mjs`. Posible ajuste de la referencia de versión de Starlight en `docs/proyecto/02-adr-0001-stack.md`.
- CI: la caché de navegadores de Playwright va ligada a la versión instalada (`.github/workflows/ci.yml:91`), así que se invalidará una vez.
- Despliegue: Vercel debe construir con Node.js ≥ 22.23.4.
- JavaScript de cliente, terceros y almacenamiento en el navegador: sin cambios. No hay impacto LSSI-CE ni RGPD.

## Fuera de alcance

- TypeScript 7.x (hay una 7.0.2 disponible): es un cambio de versión mayor y irá en un change aparte.
- `sharp`, que ya usa un rango (`^0.35.3`) y se actualiza solo con el lockfile.
- Retirar `unsafe-inline` de la CSP (P0-05), aunque Astro 7.4 incluye correcciones de CSP: eso es su propio change.
- Adoptar la estrategia de estilos `attribute` y reescribir los estilos con ámbito que dependen de ella.
- Automatizar las actualizaciones (Dependabot o Renovate, ítem P1 de la auditoría).

## Preguntas abiertas

- ¿Qué versión de Node.js usa el proyecto de Vercel para construir? Si es una 22.x anterior a la 22.23.4, el despliegue fallará hasta cambiarla en la configuración del proyecto (acción manual fuera del repo).
