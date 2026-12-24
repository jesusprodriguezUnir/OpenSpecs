# Tasks

## 1. Base OpenSpec 2.4.2

- [x] 1.1 Generar `tests/fixtures/openspec-cli-2.4.2.json`, fijar `OPENSPEC_VERSION: 2.4.2` en la CI y actualizar los tests acoplados a la versión (`Scenario: Versión de OpenSpec fijada`, `Scenario: Versión de la fixture distinta de la página`)
- [x] 1.2 `versionMismatches` y `tests/unit/version.test.ts`: `Scenario: Páginas y comandos con la versión de la CI` y `Scenario: Página con otra versión`

## 2. Ejemplos ejecutables

- [x] 2.1 Crear `src/lib/fences.mjs`, `scripts/doc-examples.mjs` y `npm run examples:check`; comprobar que falla con el contenido anterior (4 ejemplos rotos)
- [x] 2.2 Añadir la comprobación al job `openspec` y tests de `Scenario: Ejemplos publicados válidos`, `Scenario: Regla de config.yaml ignorada por la CLI`, `Scenario: Delta que omite escenarios vigentes`, `Scenario: Ningún ejemplo encontrado` y `Scenario: Comprobación de ejemplos en la CI`

## 3. Contenido

- [x] 3.1 Corregir `lifecycle`, `operations`, reglas, deltas `MODIFIED`, `## Purpose`, receta de refactor, requisito de Node.js y rutas de skills, probando cada dato con la CLI
- [x] 3.2 Documentar `RENAMED`, presets, copias de store por worktree, hook `Stop` sin bucles, MCP de Azure DevOps fijado, revisores en Azure Repos y .NET 10; tests `Scenario: Cuatro operaciones con ejemplo` y `Scenario: Receta de refactor con skip_specs`
- [x] 3.3 Añadir guías oficiales a `src/data/resources.yaml`

## 4. Exportación para agentes

- [x] 4.1 Crear `/llms.txt` y `/llms-full.txt`; tests `Scenario: Índice para agentes`, `Scenario: Contenido completo para agentes`, `Scenario: Sin sintaxis de componentes` y `Scenario: Componente sin conversión`

## 5. SEO y navegación

- [x] 5.1 `seoTitle`, título de la portada, `lastmod` y `TechArticle` con autor e imagen; tests de los seis escenarios nuevos de `seo`
- [x] 5.2 Enlaces de edición y al repositorio; tests de los tres escenarios de `navegacion`

## 6. Accesibilidad y aspecto

- [x] 6.1 `Checklist.astro`, manual en tema oscuro y desbordamientos en móvil; tests de los cinco escenarios de «Accesibilidad de todas las páginas publicadas»
- [x] 6.2 Resúmenes de «Cómo se hizo» con formato; tests `Scenario: Código y negrita interpretados` y `Scenario: HTML del resumen escapado`
- [x] 6.3 Subrayado de encabezados partidos, degradado del hero y espacio ausente en la portada
- [x] 6.4 Retirar el script de Vercel Web Analytics y actualizar la política de privacidad, sus tests y `w11-legal-y-analitica`

## 7. Dependencias y documentación

- [x] 7.1 Astro 7.5.3, Starlight 0.43.4 y `@astrojs/sitemap` 3.7.8; `npm audit` sin avisos corregibles sin saltos de versión mayor
- [x] 7.2 README, `CLAUDE.md`, `AGENTS.md`, roadmap, convenciones y novedades de OpenSpec
- [x] 7.3 Regenerar el manual PDF (`npm run manual:pdf`)

## 8. Verificación

- [x] 8.1 `npm run build`, `npx astro check`, `npm run test`, `npm run scenarios:check`, `npm run examples:check`, `npm run manual:check` y `openspec validate --all --strict` en verde
- [ ] 8.2 Revisar el preview de Vercel en móvil (360 px) y escritorio, y las cabeceras de `/llms.txt`

## Workflow follow-up

- Revisión humana de la propuesta y las deltas, subagente `spec-verifier` y archivado con `/openspec-archive-change`. Al archivar cambia `/como-se-hizo/`, así que hay que regenerar el manual PDF en el mismo commit.
- Ejecutar `openspec update` para llevar a la 2.4.2 las skills versionadas en el repositorio.
