## Context

`spec-verifier` ya cruza escenarios con tests, pero es un modelo. Su revisión no se repite igual cada vez y no forma parte de la política de la rama. Una comprobación determinista en la CI cubre la parte mecánica (¿existe un test con ese nombre?) y deja al subagente la parte de criterio (¿el test observa el escenario?).

## Decisions

### D1. Línea base que solo mengua (trinquete)
Hacer obligatoria la regla de golpe dejaría la CI en rojo por 16 huecos heredados. Una lista de excepciones normal crecería con el tiempo. Por eso el script también falla cuando una entrada de la línea base ya está cubierta o ya no existe: la lista solo se puede reducir.
- Alternativa descartada: escribir los 16 tests en este change. Mezcla una verja de calidad con cambios en landing y despliegue, y retrasa la verja.
- Alternativa descartada: opción `--write-baseline` en el script. Facilitaría que el agente regenerara la línea base para pasar la CI, que es justo lo que se quiere evitar.

### D2. Solo `openspec/specs/`
Los deltas de un change en curso todavía no tienen tests, porque se escriben en `/opsx:apply`. Como el archive va en la misma PR, en cuanto los escenarios llegan a `openspec/specs/` la verja los exige sobre ese commit candidato.

### D3. Coincidencia por «contiene», como dice la convención
Se busca la cadena `Scenario: <nombre>` en el contenido de los ficheros `*.spec.*` / `*.test.*` de `tests/` y `src/`, excluyendo `fixtures/`. Queda abierto endurecerlo a coincidencia exacta (ver Preguntas abiertas en proposal.md).

### D4. Sin dependencias y en un job propio
El script solo usa `node:fs`, así que el job no necesita `npm ci`. Va en un job independiente para que su fallo no oculte los demás, como exige el requisito "Jobs independientes y paralelos".

### D5. Protección de la línea base en Claude Code
Se añade `ask` para `Edit`/`Write` sobre `tests/escenarios-sin-test.json`. Solo intercepta las herramientas de edición: una escritura por terminal se la saltaría. La protección real es la revisión de la PR, porque cualquier entrada nueva hace fallar el job.

## Risks / Trade-offs

- **Falso positivo por prefijo** (D3): mitigado por la revisión de `spec-verifier`.
- **Escenarios con nombre duplicado** en capacidades distintas: un mismo test los cubre a ambos. Hoy no hay duplicados.
