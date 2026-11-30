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
La fixture `tests/fixtures/openspec-cli-2.2.0.json` guarda la salida de `openspec --help` (y la de cada subcomando) de 2.2.0 y la lista de skills que instala `openspec init` con el perfil ampliado. El script `snapshot:openspec` genera la fixture en un directorio temporal con `HOME`, `USERPROFILE`, `APPDATA` y `XDG_CONFIG_HOME` apuntando a ese directorio, y solo ejecuta `init --scope project --tools claude`. Nunca ejecuta `update`: `update` escribe también en `~/.agents/skills` y `~/.claude/skills` aunque se lance dentro de un proyecto (comprobado el 30/11/2026). La fixture 1.14.0 se conserva: la tabla de equivalencias de la guía de migración se contrasta contra ella.

### D4. URL estables
`/guias/flujo-opsx/` conserva su URL (decidido 30/11/2026); cambian la etiqueta del sidebar y el contenido. Sin redirección.

### D5. Requisitos de landing: decisión por requisito (opción B, 30/11/2026)
w19 no espera a w18. Los cuatro requisitos de `openspec/specs/landing/spec.md` que nombran `/opsx:*` los elimina el delta `REMOVED` de w18, así que **w19 no añade ningún delta de `landing`**:

| Requisito principal | Mención `/opsx:*` | Tratamiento |
|---|---|---|
| Ciclo /opsx en cuatro pasos | sí | REMOVED en w18 |
| Terminal decorativa sin JavaScript | sí | REMOVED en w18 |
| Bloques de la infografía | sí (`El ciclo diario con /opsx`) | REMOVED en w18 |
| Infografía fiel a OpenSpec | sí (comandos) | REMOVED en w18 |
| Resto (hero, recorridos, accesibilidad, etc.) | no | sin cambios |

Pendiente al archivar w18 (no es de w19 ni se edita w18): sus ADDED «Ciclo de un change en seis pasos» y «Comandos de la home documentados» introducen `/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:verify` y `/opsx:archive` en la spec principal. Hay que migrarlos a skills tras archivar w18 (follow-up). Los componentes `CicloChange.astro` e `InfografiaSdd.astro` y los tests de `landing` que w18 reescribe conservan `/opsx:*` hasta entonces y se citan como menciones justificadas en 5.1.

w11 y w16 no tocan `landing`. w16 (sin empezar) se reescribe a 2.x en la tarea 0.3.

*Alternativa descartada*: migrar los changes abiertos en caliente, o esperar a su archivo: retrasa la corrección de la web (enseña `/opsx:*` como vigente) sin un beneficio claro.

### D6. Inventario de `openspec update --dry-run` (tarea 1.2)
`openspec update --dry-run` en el repositorio (2.2.0) propone 27 cambios:
- **Añadir** `.agents/skills/`: `openspec` (con `references/answers.md`, `where-things-stand.md`, `without-skills.md`), `openspec-propose`, `openspec-explore`, `openspec-apply-change`, `openspec-archive-change`, `openspec-sync-specs`, `openspec-update-change` y `.openspec-target`.
- **Añadir** `.claude/skills/openspec/` (mismos ficheros de referencia) y **actualizar** `.claude/skills/openspec-{apply-change,archive-change,explore,propose,sync-specs,update-change}/SKILL.md`.
- **Borrar** `.claude/commands/opsx/{apply,archive,explore,propose,sync,update}.md`.
- **Conservar**: `openspec/config.yaml`, `openspec/specs/`, `openspec/changes/`, `CLAUDE.md`, `AGENTS.md`, `.claude/commands/roadmap-propose.md`, `.claude/agents/spec-verifier.md` y `.github/pull_request_template.md` (no los toca `update`; se adaptan a mano).

Nombres de skill verificados en el paquete 2.2.0 (`dist/core/shared/skill-generation.js`) y en una instalación de prueba con el perfil ampliado:

| Workflow | Perfil | Skill (2.2.0) | Equivalente 1.x |
|---|---|---|---|
| propose | core | `openspec-propose` | `/opsx:propose` |
| explore | core | `openspec-explore` | `/opsx:explore` |
| apply | core | `openspec-apply-change` | `/opsx:apply` |
| update | core | `openspec-update-change` | `/opsx:update` |
| sync | core | `openspec-sync-specs` | `/opsx:sync` |
| archive | core | `openspec-archive-change` | `/opsx:archive` |
| new | ampliado | `openspec-new-change` | (ver tabla de la guía) |
| continue | ampliado | `openspec-continue-change` | (ver tabla de la guía) |
| ff | ampliado | `openspec-ff-change` | (ver tabla de la guía) |
| verify | ampliado | `openspec-verify-change` | `/opsx:verify` |
| onboard | ampliado | `openspec-onboard` | (ver tabla de la guía) |
| bulk-archive | ampliado | `openspec-bulk-archive-change` | (ver tabla de la guía) |
| (router) | siempre con skills | `openspec` | — (`/openspec` en 2.2.0) |

### D7. Cambios de contenido derivados de la decisión sobre la guía de migración
Añadir la guía al grupo Guías obliga a un delta `MODIFIED` del orden del sidebar y del enlace «Siguiente paso» de Guías, que w19 incluye (no existen en la propuesta inicial). Se coloca al final del grupo, tras `configuracion`. La cadena «Siguiente paso» no cambia: `configuracion` sigue enlazando a `/agentes/claude-code/` y la guía de migración enlaza también a `/agentes/claude-code/` (un delta MODIFIED que cambiara ese enlace obligaría a eliminar un escenario, que `validate --strict` rechaza). La guía de migración queda fuera de esa cadena: es una página lateral y no un eslabón del recorrido, así que el test de Guías la trata aparte y no como destino de «Siguiente paso».

### D8. Campo `commands` de content-rules: opción A (ampliar a skills 2.x)
w19 toca código de w18 (`src/lib/content-rules.ts`). `COMMAND_PATTERN` pasa de `/^\/opsx:[a-z][a-z-]*$/` a `/^\/openspec(?:-[a-z]+)*$/`, es decir, skills `/openspec-<nombre>` y el router `/openspec`, con la forma de la fixture 2.2.0. No se acepta `/opsx:*` en ningún caso: la única página que lo usaba (`guias/flujo-opsx`) se migra en 3.3, así que no hay transición que cubrir. Mensaje de error: «cada comando debe tener la forma /openspec-<nombre>». Tests de `tests/unit/content-rules.test.ts` ajustados (20/20 en verde). **Para el archivo de w18:** su requirement «Campo commands validado» describe la forma `/opsx:<nombre>`; al archivar w18 debe leerse con esta decisión (ver delta de contenido de w19 si lo recoge; si no, anotar como follow-up).

## Risks / Trade-offs

- **Nombres exactos de las skills**: hay que tomarlos de `openspec init` 2.2.0, no de notas de prensa → la tarea 1.2 los extrae antes de escribir contenido.
- **Volumen** (91 ficheros): riesgo de dejar referencias sueltas → tarea de búsqueda final `git grep opsx` limitada a menciones históricas justificadas (archivo de changes, guía de migración).
- **Changes abiertos** con `/opsx:*` en sus artefactos: no afectan a `validate`, pero confunden; ver Preguntas abiertas.

## Open Questions

Ver `proposal.md` → Preguntas abiertas.
