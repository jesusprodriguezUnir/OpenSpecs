Fuera de roadmap: actualización del sitio, del manual autogenerado y de la colección de recursos a OpenSpec 2.3.0 tras su publicación en diciembre de 2026.

# Proposal

## Why

La web y la integración continua están fijadas en OpenSpec 2.2.0, pero OpenSpec 2.3.0 ya se ha publicado con una capacidad central nueva (**Lifecycle Actions** en `openspec/config.yaml` y el comando `openspec lifecycle`). Además, la auditoría frente a la documentación oficial actual (`openspec.dev/docs` y `Fission-AI/OpenSpec`) revela huecos de OpenSpec 2.0–2.2 que hoy apenas aparecen como una fila de tabla en la referencia CLI —instalación binaria sin Node, alcance `--scope global|project`, `store` y `workset` (beta), `doctor`, `context` y la lista ampliada de más de 30 agentes—, así como entradas heredadas de 1.x en la colección de recursos externos.

## What Changes

- **Actualización de versión a OpenSpec 2.3.0**:
  - Fijar `OPENSPEC_VERSION: 2.3.0` en `.github/workflows/ci.yml` y en los ejemplos de `/equipo/ci/`.
  - Regenerar la fixture de CLI `tests/fixtures/openspec-cli-2.3.0.json` con `npm run snapshot:openspec` (ajustando `scripts/openspec-help-snapshot.mjs` si 2.3.0 incorpora workflows o subcomandos nuevos) y actualizar los tests acoplados a `2.2.0`.
  - Actualizar `openspecVersion: "2.3.0"` y `lastReviewed` en las 23 páginas de guía y referencia, actualizar `docs/proyecto/07-novedades-openspec-2.md` y regenerar `public/manual-openspec.pdf` (`npm run manual:pdf`).
- **Documentación de novedades de OpenSpec 2.3.0**:
  - Documentar **Lifecycle Actions** (`lifecycle` en `openspec/config.yaml`, modos `auto` y `suggest`, y comando `openspec lifecycle`) en `/guias/configuracion/`, `/referencia/cli/`, `/referencia/plantillas/` y los puntos relevantes de `/equipo/` (integración con rastreadores y gobierno).
- **Cierre de huecos de OpenSpec 2.0–2.2 en las páginas existentes (sin añadir páginas nuevas al sidebar)**:
  - Documentar la instalación binaria directa (`install.sh` / `install.ps1` y `openspec install`) y el comportamiento de `--scope global|project` en `/empieza/instalacion/` y `/empieza/primer-cambio/`.
  - Integrar **Stores y Worksets (beta)** y los comandos **`openspec doctor` / `openspec context`** en `/guias/configuracion/`, `/guias/recetas/`, `/referencia/cli/`, `/referencia/glosario/` y `/referencia/faq/`.
  - Actualizar el catálogo y alcance de herramientas compatibles (30+ agentes) en `/agentes/otros/` y `/empieza/instalacion/` contrastado contra `openspec init --help` de 2.3.0.
  - Limpiar menciones residuales de 1.x/1.14 fuera de `/guias/migracion-2x/`.
- **Depuración y actualización de recursos externos (`src/data/resources.yaml`)**:
  - Incorporar enlaces a las guías oficiales 2.x/2.3 de `openspec.dev/docs` (Lifecycle Actions, Worksets, changelog 2.x).
  - Revisar entradas heredadas de la era 1.x, verificar la vigencia de la guía de `stores-beta` y eliminar el solapamiento entre las dos entradas del libro de Roberto Canales manteniendo el identificador exigido por la spec (`roberto-canales-libro-sdd`).

## Fuera de alcance

- Reescribir o actualizar los 13 documentos históricos de `docs/openspec-kb/` (permanecen congelados como archivo histórico de la versión 1.13/1.14).
- Modificar `docs/Manual/OpenSpec-desde-cero-manual_1.pdf` (PDF previo estático fuera de CI; el manual vivo del sitio es `public/manual-openspec.pdf`).
- Crear nuevas rutas o páginas en el sidebar (se conserva el mapa de 23 páginas y las cadenas actuales de «Siguiente paso»).
- Tocar los changes actualmente abiertos (`w11-legal-y-analitica`, `w16-caso-completo-reservas`, `w18-rediseno-visual`).

## Capabilities

### New Capabilities

_(Ninguna: todo el comportamiento observable pertenece a dominios ya existentes.)_

### Modified Capabilities

- `calidad`: actualizar la versión exacta fijada de OpenSpec en CI de `2.2.0` a `2.3.0`.
- `contenido`: actualizar la referencia de versión de la fixture de CLI a `2.3.0`, corregir la mención residual a `/opsx:propose` en el requisito de `/agentes/skills/`, y añadir requisitos verificables para la documentación de instalación sin Node y `--scope`, Lifecycle Actions en `/guias/configuracion/` y los nuevos términos del glosario (`Workset` y `Lifecycle action`).

## Impact

- **CI y tooling**: `.github/workflows/ci.yml`, `scripts/openspec-help-snapshot.mjs`, `tests/fixtures/openspec-cli-2.3.0.json`, `docs/proyecto/07-novedades-openspec-2.md`.
- **Contenido y datos**: las 23 páginas de guía/referencia en `src/content/docs/`, `src/data/resources.yaml` y `public/manual-openspec.pdf` (+ su fichero de huella).
- **Tests**: `tests/unit/ci.test.ts`, `tests/unit/cli-reference.test.ts`, `tests/unit/migracion.test.ts`, `tests/e2e/contenido.spec.ts`, `tests/e2e/referencia-recursos.spec.ts`, más tests para los nuevos escenarios.
- **JavaScript de cliente, terceros y almacenamiento en el navegador (LSSI-CE/RGPD)**: este change no añade JavaScript de cliente, no incorpora servicios ni scripts de terceros y no utiliza cookies ni almacenamiento en el navegador. Sin impacto LSSI-CE/RGPD.

## Preguntas abiertas

- Confirmar con la CLI `2.3.0` instalada (`openspec --help` y `openspec lifecycle --help`) si existen subcomandos, flags o workflows nuevos adicionales a `openspec lifecycle` antes de fijar definitivamente `tests/fixtures/openspec-cli-2.3.0.json`.
- Verificar al implementar si la URL `https://github.com/Fission-AI/OpenSpec/blob/main/docs/stores-beta/user-guide.md` sigue activa o fue movida a `openspec.dev/docs`.
