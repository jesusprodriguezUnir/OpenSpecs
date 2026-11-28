## 1. Verja de cobertura

- [x] 1.1 `scripts/scenario-coverage.mjs` con `collectScenarios`, `collectTestSources`, `readBaseline` y `checkCoverage` (función pura)
- [x] 1.2 Línea base `tests/escenarios-sin-test.json` generada una sola vez a partir de `main` (16 escenarios)
- [x] 1.3 Script `scenarios:check` en `package.json`
- [x] 1.4 Tests Vitest en `tests/unit/scenario-coverage.test.ts`: "Scenario: Escenario vigente cubierto por un test", "Scenario: Escenario vigente sin test falla la cobertura", "Scenario: Escenario de la línea base ya cubierto falla la cobertura", "Scenario: Entrada de la línea base inexistente falla la cobertura", "Scenario: Hueco conocido en la línea base no bloquea", "Scenario: Los changes sin archivar no se comprueban"

## 2. CI y protección

- [x] 2.1 Job `escenarios` en `.github/workflows/ci.yml`
- [x] 2.2 Test "Scenario: Job de cobertura de escenarios en CI" en `tests/unit/ci.test.ts`
- [x] 2.3 `ask` sobre `tests/escenarios-sin-test.json` en `.claude/settings.json`

## 3. Documentación

- [x] 3.1 Convención en `docs/proyecto/05-convenciones.md`, `CLAUDE.md`, `AGENTS.md` y `README.md`

## 4. Cierre

- [x] 4.1 `npm run scenarios:check`, `npm run test:unit`, `npx astro check` y `openspec validate --all --strict --no-interactive` en verde
- [ ] 4.2 Ratificar el delta de `calidad`, pasar `spec-verifier` y archivar el change en esta PR (commit propio)
