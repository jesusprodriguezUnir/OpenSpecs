Fuera de roadmap: convertir en verja la regla «cada Scenario tiene su test», que hoy solo comprueba el subagente `spec-verifier`.

## Why

La convención de `docs/proyecto/05-convenciones.md` pide que cada Scenario tenga un test cuyo título contenga `Scenario: <nombre>`. Hoy esa correspondencia solo la revisa `spec-verifier`, que es un control asistido: su veredicto depende del modelo y no bloquea la integración.

Medido sobre `main` (4595c60): 16 de los 213 escenarios de `openspec/specs/` no tienen ningún test que los nombre. Algunos se marcaron como cubiertos al archivar (`fix-cursor-terminal`: «Cursor visible al terminar», «Ninguna animación infinita en la landing») y sus tests desaparecieron en cambios posteriores sin que nada avisara.

## What Changes

- Nuevo script `scripts/scenario-coverage.mjs` (`npm run scenarios:check`): extrae los escenarios de `openspec/specs/**/spec.md`, busca `Scenario: <nombre>` en los ficheros de test de `tests/` y `src/` y falla si alguno no está cubierto.
- Línea base `tests/escenarios-sin-test.json` con los 16 huecos actuales. Funciona como trinquete: solo puede menguar. El script falla si aparece un hueco nuevo, si un escenario de la línea base ya tiene test (hay que quitarlo) o si la línea base cita un escenario que ya no existe.
- Nuevo job bloqueante `escenarios` en `.github/workflows/ci.yml`.
- `.claude/settings.json` pide confirmación antes de editar la línea base, para que el agente no la amplíe por su cuenta para poner la CI en verde.
- Documentación de la convención en `CLAUDE.md`, `AGENTS.md`, `README.md` y `docs/proyecto/05-convenciones.md`.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `calidad`: añade el requisito "Cobertura de escenarios por tests".

## Impact

- **JavaScript de cliente**: ninguno. **Terceros**: ninguno. **Almacenamiento en el navegador**: sin cambios. No afecta al sitio publicado.
- **Ficheros**: `scripts/scenario-coverage.mjs`, `tests/escenarios-sin-test.json`, `tests/unit/scenario-coverage.test.ts`, `tests/unit/ci.test.ts`, `.github/workflows/ci.yml`, `package.json`, `.claude/settings.json`, documentación del proyecto.
- **CI**: un job más, sin dependencias npm (solo `node:fs`); tarda segundos.

## Fuera de alcance

- Escribir los tests de los 16 escenarios de la línea base: cada uno se cierra en su propio change o `fix-`, quitándolo de la línea base en el mismo commit.
- Comprobar los deltas de changes sin archivar: el archive va en la misma PR, así que la verja los cubre en cuanto pasan a `openspec/specs/`.
- Comprobar que el test observa de verdad el escenario (calidad del oráculo): sigue siendo trabajo de `spec-verifier` y de la revisión humana.
- Revisar «Preview por PR» (`despliegue`), que depende de Vercel y quizá no admita un test automatizado; queda en la línea base hasta decidirlo.

## Preguntas abiertas

- ¿«Preview por PR» se cubre con un test sobre `vercel.json` o se reformula el escenario?
- ¿La coincidencia debe ser exacta en lugar de «contiene»? La convención actual dice «contenga»; un nombre que sea prefijo de otro («Contenido como texto» frente a «Contenido como texto y no como imagen») podría darse por cubierto sin serlo.
