## ADDED Requirements

### Requirement: Cobertura de escenarios por tests
La CI SHALL comprobar que cada Scenario de `openspec/specs/` tiene al menos un fichero de test en `tests/` o `src/` cuyo contenido incluya `Scenario: <nombre>`, y MUST fallar si alguno no lo tiene, salvo que figure en la línea base `tests/escenarios-sin-test.json`. La línea base MUST solo poder menguar: la comprobación SHALL fallar también si una entrada ya está cubierta por un test o no corresponde a ningún escenario vigente. Los escenarios de changes sin archivar MUST NOT comprobarse.

#### Scenario: Escenario vigente cubierto por un test
- **GIVEN** todos los escenarios de `openspec/specs/` tienen un test que los nombra
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** la comprobación termina con éxito e informa de cuántos escenarios tienen test

#### Scenario: Escenario vigente sin test falla la cobertura
- **GIVEN** un escenario de `openspec/specs/` sin test que lo nombre y fuera de la línea base
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** la comprobación falla e indica la capacidad y el nombre del escenario

#### Scenario: Escenario de la línea base ya cubierto falla la cobertura
- **GIVEN** un escenario de la línea base que ya tiene un test que lo nombra
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** la comprobación falla y pide quitarlo de la línea base

#### Scenario: Entrada de la línea base inexistente falla la cobertura
- **GIVEN** una entrada de la línea base que no corresponde a ningún escenario de `openspec/specs/`
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** la comprobación falla y pide quitar la entrada

#### Scenario: Hueco conocido en la línea base no bloquea
- **GIVEN** un escenario sin test que figura en la línea base
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** la comprobación termina con éxito e informa del tamaño de la línea base

#### Scenario: Los changes sin archivar no se comprueban
- **GIVEN** un change abierto con escenarios en sus delta specs y sin tests
- **WHEN** se ejecuta `npm run scenarios:check`
- **THEN** esos escenarios no se tienen en cuenta

#### Scenario: Job de cobertura de escenarios en CI
- **WHEN** se inspecciona el workflow de CI
- **THEN** existe un job `escenarios`, sin dependencias de otros jobs, que ejecuta `npm run scenarios:check`
