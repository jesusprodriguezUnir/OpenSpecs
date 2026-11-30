# Tasks

## 0. Decisiones previas

- [x] 0.1 Recoger la respuesta del autor a las Preguntas abiertas 2–4 de `proposal.md` y ajustar deltas si cambia alguna; verificar con `openspec validate w19-migracion-openspec-2 --strict --no-interactive` (decisiones del 30/11/2026 registradas en `proposal.md` y `design.md` D4; sin cambios de deltas)
- [x] 0.2 Registrar la opción B (w19 no espera a w18/w11) en `design.md` D5: w18 elimina los cuatro requisitos de `landing` con `/opsx:*`, así que w19 no añade delta de `landing`; el follow-up de los ADDED de w18 queda anotado para su archivo. `w18` y `w11` siguen abiertos (no se archivan en esta tarea)
- [x] 0.3 Reescribir los artefactos de `w16-caso-completo-reservas` a la sintaxis 2.x

## 1. Herramienta y repositorio

- [x] 1.1 Instalar OpenSpec 2.2.0 en local y comprobar `openspec --version`
- [x] 1.2 Ejecutar `openspec update --dry-run`, guardar la lista de ficheros que borra/conserva en `design.md` y anotar los nombres exactos de las skills instaladas
- [x] 1.3 Ejecutar `openspec update`; adaptar `CLAUDE.md`/`AGENTS.md`, `.claude/commands/roadmap-propose.md`, `.claude/agents/spec-verifier.md` y `.github/pull_request_template.md` a la invocación 2.x (ejecutado sin aislar HOME: instaló skills globales, retiradas a mano el 2026-11-30)
- [x] 1.4 Fijar `OPENSPEC_VERSION: 2.2.0` en `.github/workflows/ci.yml`; test `Scenario: Versión de OpenSpec fijada` actualizado

## 2. Fixture y comprobación de referencia

- [x] 2.1 Adaptar `scripts/openspec-help-snapshot.mjs` a la ayuda de 2.2.0 y a la lista de skills; regenerar la fixture
- [x] 2.2 Adaptar la comprobación a skills; tests `Scenario: Comando de chat inexistente`, `Scenario: Comando de chat retirado` y `Scenario: Versión de la fixture distinta de la página`

## 3. Contenido

- [x] 3.1 Reescribir `/referencia/cli/` (comandos nuevos incluidos) y `/referencia/comandos-chat/` con `openspecVersion: "2.2"`; test `Scenario: Comandos principales documentados`
- [x] 3.2 Crear la guía «Migrar de OpenSpec 1.x a 2.x» y añadirla al sidebar; tests `Scenario: Guía de migración publicada` y `Scenario: Tabla de equivalencias completa`
- [x] 3.3 Migrar Empieza, Guías, Con tu agente, En equipo y glosario a la sintaxis 2.x y actualizar `openspecVersion`/`lastReviewed`
- [x] 3.4 Regenerar el manual PDF (`public/manual-openspec.pdf`)
- [x] 3.5 Añadir el libro de Canales (2026) a la colección `resources` como recurso externo (solo enlace a Leanpub)

## 4. Docs de proyecto

- [x] 4.1 Sustituir `docs/proyecto/07-novedades-openspec-1.14.md` por `07-novedades-openspec-2.md` y actualizar prompts de `04-roadmap-de-changes.md`
- [x] 4.2 Añadir deltas `MODIFIED` que acorten por debajo de 500 caracteres los requisitos que OpenSpec ≥1.15 marca como largos: «Maquetación del manual como libro» y «Contenido incorporado de la base de conocimiento» (`contenido`) y «JSON-LD BreadcrumbList» (`seo`); los ejemplos pasan a Scenarios sin cambiar el comportamiento. «Referencia de comandos coherente con la CLI fijada» ya queda cubierto por el delta de este change

## 5. Cierre

- [x] 5.1 `git grep -n opsx` solo devuelve menciones históricas justificadas (archivo de changes, guía de migración, changes abiertos decididos en 0.1)
- [x] 5.2 npm run build, npx astro check, npm run test, npm run scenarios:check y openspec validate --all --strict en verde
- [x] 5.3 Restaurar `--strict` en el Stop hook de `.claude/settings.json` cuando la validación estricta pase con la versión local
