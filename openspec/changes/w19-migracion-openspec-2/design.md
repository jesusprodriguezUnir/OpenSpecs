## Context

El sitio y el propio repositorio usan OpenSpec 1.14/1.15 con comandos `/opsx:*`. OpenSpec 2.0.0 los retira; `latest` es 2.2.0. ADR-0001 fija el stack del sitio y no se contradice: solo cambia la versión de una herramienta de desarrollo.

## Goals / Non-Goals

**Goals**
- Que todo lo que el sitio enseña funcione con la versión actual de OpenSpec.
- Que el repositorio (ejemplo vivo del sitio) use la misma versión que enseña.
- Que la comprobación automática de la referencia impida volver a documentar comandos inexistentes.

**Non-Goals**
- Cambiar URL públicas o la estructura del sidebar (salvo la guía nueva).
- Reescribir el contenido editorial más allá de la sintaxis y las novedades de 2.x.

## Decisions

### D1. Versión exacta 2.2.0
Se fija la versión exacta, como hasta ahora. *Alternativa descartada*: `^2` o `latest`, porque rompe la reproducibilidad de `openspec validate` en CI.

### D2. Migración con `openspec update`
Se ejecuta primero `openspec update --dry-run`, se revisa la lista de ficheros que borra y conserva, y después `openspec update`. Los ficheros personalizados (`.claude/commands/roadmap-propose.md`, `spec-verifier`) se adaptan a mano. *Alternativa descartada*: `openspec init` desde cero, porque perdería `config.yaml`.

### D3. Fixture basada en skills
La fixture guarda la salida de `openspec --help` (y la de cada subcomando) de 2.2.0 y la lista de skills que genera `openspec init`. El script `snapshot:openspec` existente se adapta. La comprobación compara las skills documentadas en `/referencia/comandos-chat/` con la fixture.

### D4. URL estables
`/guias/flujo-opsx/` mantiene su URL (pendiente de decisión del autor, ver Preguntas abiertas); se cambia la etiqueta del sidebar y el contenido.

### D5. Requisitos de landing tras archivar w18
w18, w11 y chore-cobertura-escenarios se archivan antes de aplicar w19. Al archivar w18, se añade a este change el delta de `landing` que migre los requisitos que aún nombren `/opsx:*`. w16 (sin empezar) se reescribe a 2.x antes de su apply. *Alternativa descartada*: migrar los changes abiertos en caliente, porque obliga a rehacer deltas de w18 ya implementados casi por completo.

## Risks / Trade-offs

- **Nombres exactos de las skills**: hay que tomarlos de `openspec init` 2.2.0, no de notas de prensa → la tarea 1.2 los extrae antes de escribir contenido.
- **Volumen** (91 ficheros): riesgo de dejar referencias sueltas → tarea de búsqueda final `git grep opsx` limitada a menciones históricas justificadas (archivo de changes, guía de migración).
- **Changes abiertos** con `/opsx:*` en sus artefactos: no afectan a `validate`, pero confunden; ver Preguntas abiertas.

## Open Questions

Ver `proposal.md` → Preguntas abiertas.
