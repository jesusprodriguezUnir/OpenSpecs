# Tasks

## 1. Base CLI 2.3.0, fixture y CI

- [x] 1.1 Actualizar la CLI local (o entorno aislado) a `@fission-ai/openspec@2.3.0`, revisar `openspec --help`, `openspec lifecycle --help`, `openspec init --help` y `scripts/openspec-help-snapshot.mjs`, y generar `tests/fixtures/openspec-cli-2.3.0.json` con `npm run snapshot:openspec`; verificar que la fixture declara versión `2.3.0` y lista todos los comandos y skills vigentes.
- [x] 1.2 Actualizar `OPENSPEC_VERSION: 2.3.0` en `.github/workflows/ci.yml`, actualizar `tests/unit/ci.test.ts` (cubriendo `Scenario: Versión de OpenSpec fijada`) y `docs/proyecto/07-novedades-openspec-2.md` con las novedades reales de `2.3.0`; verificar con `npx vitest run tests/unit/ci.test.ts`.
- [x] 1.3 Actualizar las referencias de fixture y versión en `tests/unit/cli-reference.test.ts` (cubriendo `Scenario: Versión de la fixture distinta de la página`), `tests/unit/migracion.test.ts`, `tests/e2e/referencia-recursos.spec.ts` y `tests/e2e/contenido.spec.ts` para validar contra `openspec-cli-2.3.0.json` y `2.3.0`.

## 2. Novedades 2.3.0 y huecos de 2.0–2.2 en Empieza y Guías

- [x] 2.1 Actualizar `src/content/docs/empieza/instalacion.mdx` y `src/content/docs/empieza/primer-cambio.mdx` para documentar la instalación directa sin Node (`install.ps1` en PowerShell e `install.sh` en bash), explicar `--scope global|project` en `openspec init`, limpiar menciones residuales de 1.x y actualizar `openspecVersion: "2.3.0"` y `lastReviewed`; añadir tests E2E con `Scenario: Instalación binaria con variantes PowerShell y bash` y `Scenario: Alcance global y de proyecto documentados en instalación` y verificar en verde.
- [x] 2.2 Actualizar `src/content/docs/guias/configuracion.mdx` para añadir la sección de **Lifecycle Actions** (bloque `lifecycle` en `openspec/config.yaml`, modos `auto` y `suggest`, y comando `openspec lifecycle`) e integrar la configuración multi-repo con **Stores** (`store:` en `config.yaml`) y **Worksets (beta)**; añadir tests E2E con `Scenario: Sección de Lifecycle Actions en configuración` y `Scenario: Comando openspec lifecycle documentado en configuración` y verificar en verde.
- [x] 2.3 Actualizar el resto de páginas de Empieza y Guías (`empieza/que-es.mdx`, `empieza/conceptos.mdx`, `guias/formato-de-specs.mdx`, `guias/flujo-opsx.mdx`, `guias/recetas.mdx`, `guias/brownfield.mdx`, `guias/migracion-2x.mdx`) incorporando receta de trabajo multi-repo con `store`/`workset` y diagnóstico con `doctor`/`context`, limpiando restos de 1.x fuera de `migracion-2x.mdx` y actualizando `openspecVersion: "2.3.0"` y `lastReviewed`; verificar con `npm run build`.

## 3. Con tu agente y En equipo

- [x] 3.1 Actualizar `src/content/docs/agentes/otros.mdx`, `src/content/docs/agentes/claude-code.mdx` y `src/content/docs/agentes/skills.mdx` con el catálogo actualizado de herramientas soportadas (contrastado contra `openspec init --help` de `2.3.0`) y `openspecVersion: "2.3.0"` / `lastReviewed`; verificar con `npm run build`.
- [x] 3.2 Actualizar `src/content/docs/equipo/ci.mdx` (fijando `@fission-ai/openspec@2.3.0`), `src/content/docs/equipo/jira.mdx`, `src/content/docs/equipo/azure-devops.mdx`, `src/content/docs/equipo/gobierno.mdx` y `src/content/docs/equipo/adopcion.mdx` integrando el uso de Lifecycle Actions con rastreadores/gobierno y actualizando `openspecVersion: "2.3.0"` y `lastReviewed`; verificar con `npm run build`.

## 4. Referencia y colección de recursos

- [x] 4.1 Actualizar `src/content/docs/referencia/cli.mdx`, `src/content/docs/referencia/comandos-chat.mdx` y `src/content/docs/referencia/plantillas.mdx` para reflejar todos los comandos y flags de `tests/fixtures/openspec-cli-2.3.0.json` (incluido `openspec lifecycle`, ejemplos de `lifecycle` en `config.yaml` y limpieza de menciones residuales a 1.13/1.14); verificar con `npx vitest run tests/unit/cli-reference.test.ts`.
- [x] 4.2 Actualizar `src/content/docs/referencia/glosario.mdx` y `src/content/docs/referencia/faq.mdx` añadiendo los términos `Workset` (`#workset`) y `Lifecycle action` (`#lifecycle-action`), integrando `doctor`/`context`/multi-repo en FAQ y actualizando `openspecVersion: "2.3.0"` y `lastReviewed`; añadir test E2E con `Scenario: Anclas de workset y lifecycle action en el glosario` y verificar en verde.
- [x] 4.3 Depurar y actualizar `src/data/resources.yaml` añadiendo las guías oficiales 2.x/2.3 de `openspec.dev/docs` (Lifecycle Actions, Worksets, changelog 2.x), verificando la URL de `stores-beta`, revisando recursos comunitarios de 1.x y consolidando la entrada duplicada del libro de Roberto Canales conservando `roberto-canales-libro-sdd`; verificar con `npm run build` y `npx playwright test tests/e2e/referencia-recursos.spec.ts`.

## 5. Manual PDF y verificación final

- [x] 5.1 Regenerar `public/manual-openspec.pdf` y su huella con `npm run manual:pdf`, verificar que la portada y el colofón reflejan `2.3.0`, y comprobar `npm run manual:check` en verde.
- [x] 5.2 Ejecutar la batería completa de verificación: `npm run build`, `npx astro check`, `npm run test`, `npm run scenarios:check`, `npm run links` y `openspec validate --all --strict --no-interactive` en verde.

## Workflow follow-up

- Ejecutar el subagente `spec-verifier` antes de archivar el change.
- Archivar el change con `/openspec-archive-change` tras revisar los resultados.
