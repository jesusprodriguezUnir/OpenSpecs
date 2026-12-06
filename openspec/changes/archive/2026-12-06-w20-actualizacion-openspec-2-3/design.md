# Design

## Context

El sitio se construye con Astro 7 + Starlight como salida estática (ver `docs/proyecto/02-adr-0001-stack.md`) y mantiene una puerta de calidad en CI (`.github/workflows/ci.yml`) que acopla la versión fijada de OpenSpec (`OPENSPEC_VERSION`) con:
- La fixture de CLI generada por `scripts/openspec-help-snapshot.mjs` (`tests/fixtures/openspec-cli-<version>.json`).
- Los tests unitarios y E2E que contrastan `/referencia/cli/`, `/referencia/comandos-chat/`, las cabeceras de metadatos y el workflow de CI.
- El manual descargable `public/manual-openspec.pdf`, regenerado desde `/manual/` con `npm run manual:pdf` y verificado con `npm run manual:check`.

Ver `proposal.md` para la motivación y el alcance acordado.

## Goals / Non-Goals

**Goals:**
- Alinear CI, fixture de CLI, tests, documentación pública, colección `resources` y manual PDF a OpenSpec `2.3.0`.
- Integrar las capacidades nuevas de 2.3.0 (`Lifecycle Actions`) y los huecos de 2.0–2.2 (instalación binaria, `--scope`, Stores/Worksets beta, `doctor`/`context`, catálogo actualizado de agentes) en la arquitectura actual de 23 páginas.
- Preservar el presupuesto de cero JavaScript de cliente propio, sin overrides nuevos ni dependencias adicionales (ADR-0001).

**Non-Goals:**
- Modificar `src/components/overrides/`, añadir islas de cliente o incorporar dependencias npm.
- Crear nuevas rutas en el sidebar ni alterar las cadenas «Siguiente paso».
- Actualizar `docs/openspec-kb/` (1.13/1.14) ni `docs/Manual/OpenSpec-desde-cero-manual_1.pdf`.

## Decisions

### 1. Integrar Stores, Worksets y Lifecycle Actions en páginas existentes
- **Decisión**: documentar Lifecycle Actions en `/guias/configuracion/` (junto a `config.yaml` y `operations`), Stores + Worksets (beta) en `/guias/configuracion/` y `/guias/recetas/`, y los comandos/términos en `/referencia/cli/`, `/referencia/plantillas/`, `/referencia/glosario/` y `/referencia/faq/`.
- **Alternativa descartada**: crear una página dedicada `/equipo/multi-repo/` o `/guias/multi-repo/`.
- **Motivo**: `store` y `workset` siguen marcados como **Beta** en OpenSpec 2.3.0. Integrarlos en páginas existentes evita comprometer una URL estable y modificar el sidebar y los tests de navegación hasta que la superficie multi-repo se estabilice.

### 2. Fuente de verdad para la referencia CLI y agentes soportados: salida real de la CLI 2.3.0
- **Decisión**: instalar `@fission-ai/openspec@2.3.0` en entorno aislado/local para regenerar `tests/fixtures/openspec-cli-2.3.0.json` con `npm run snapshot:openspec` y extraer la lista real de comandos, flags, skills y herramientas de `openspec init --help`.
- **Alternativa descartada**: copiar listados manualmente desde páginas web de terceros o desde resúmenes sin ejecutar la CLI.
- **Motivo**: cumple la convención del proyecto («no inventes comandos ni flags de OpenSpec: compruébalos con `openspec --help`») y mantiene la coherencia verificada por `tests/unit/cli-reference.test.ts` y `tests/e2e/referencia-recursos.spec.ts`.

### 3. Consolidar el manual y la KB sin duplicar fuentes
- **Decisión**: regenerar únicamente `public/manual-openspec.pdf` (+ huella) mediante `npm run manual:pdf` al finalizar los cambios de contenido, dejando `docs/openspec-kb/` congelado como histórico.
- **Alternativa descartada**: reescribir los 13 ficheros de `docs/openspec-kb/` en paralelo a `src/content/docs/`.
- **Motivo**: `src/content/docs/` es ya la fuente única del sitio y del manual PDF; mantener dos copias editoriales en paralelo genera deriva garantizada.

### 4. Cumplimiento de ADR-0001 (sin JS, sin overrides, sin dependencias nuevas)
- **Decisión**: cero islas de cliente, cero overrides de Starlight y cero dependencias npm nuevas.
- **Alternativa descartada**: no aplica; todo el alcance es contenido MDX, YAML de datos, fixtures JSON, tests y configuración de CI.

## Risks / Trade-offs

- **[Instalación local de CLI 2.3.0 requerida para el snapshot]** → Si el entorno donde se ejecuta `apply` tiene `2.2.0`, `npm run snapshot:openspec` generará una fixture de 2.2.0. Mitigación: actualizar primero la CLI local a `2.3.0` (o ejecutar `npx @fission-ai/openspec@2.3.0` aislando `HOME`/`USERPROFILE`/`APPDATA`/`XDG_CONFIG_HOME` como indica `docs/proyecto/07-novedades-openspec-2.md`) antes de capturar la fixture.
- **[`scripts/openspec-help-snapshot.mjs` tiene `WORKFLOWS` hardcodeado]** → Si 2.3.0 añade o renombra algún workflow de chat, el script podría omitirlo. Mitigación: inspeccionar `openspec --help` y los skills instalados en entorno aislado antes de congelar la fixture.
- **[Efectos globales de `openspec update` / `init` sin `--scope`]** → Mitigación: aislar variables de entorno de usuario al correr pruebas de CLI y documentar explícitamente `--scope global|project` en `/empieza/instalacion/`.
- **[Enlaces externos en `src/data/resources.yaml`]** → `lychee` no bloquea enlaces externos en CI, pero conviene comprobar manualmente las URLs nuevas de `openspec.dev/docs` y `stores-beta` antes de cerrar la PR.
- **[Desfase del manual PDF]** → `manual:check` fallará en CI si se edita cualquier guía sin regenerar `public/manual-openspec.pdf`. Mitigación: incluir `npm run manual:pdf` y `npm run manual:check` como paso explícito antes de la verificación final.
