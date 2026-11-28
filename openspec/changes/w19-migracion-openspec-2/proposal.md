Roadmap: 19 · docs/proyecto/04-roadmap-de-changes.md

## Why

OpenSpec 2.0.0 (publicado el 11/11/2026 en npm) retira los comandos de chat `/opsx:*` y los sustituye por skills compartidas en `.agents/skills/` (`/openspec-propose`, `/openspec-apply-change`…; desde 2.2.0 hay además un enrutador `/openspec`). La versión `latest` es 2.2.0 (24/11/2026). El sitio enseña OpenSpec 1.14: la CI fija 1.14.0, la referencia de comandos documenta `/opsx:*` y `opsx` aparece en 91 ficheros versionados (25 en `src/`). Un lector que instale hoy OpenSpec no puede seguir el tutorial. Es el riesgo principal del producto: enseñar una sintaxis que ya no existe.

Fuentes: registro npm de `@fission-ai/openspec` (`npm view … time`), notas de la release 2.0.0 en GitHub y `openspec --help` de 2.2.0 ejecutado localmente. El libro de Canales (2026, cap. 13) lo señala también.

## What Changes

- **CI**: OpenSpec fijado a 2.2.0 (exacto) en lugar de 1.14.0.
- **Repositorio**: `openspec update` para migrar a `.agents/skills/` y eliminar los ficheros de 1.x; se revisan antes con `--dry-run`. Se adaptan `CLAUDE.md`/`AGENTS.md`, `.claude/commands/roadmap-propose.md`, el subagente `spec-verifier` y la plantilla de PR a la nueva invocación.
- **Fixture de referencia**: se regenera con la ayuda de la CLI 2.2.0 y la lista de skills que instala `openspec init`.
- **Contenido**: todas las guías, la referencia (`/referencia/cli/`, `/referencia/comandos-chat/`), el glosario, el manual PDF y la home pasan a la sintaxis 2.x y declaran `openspecVersion: "2.2"`. Se documentan los comandos nuevos de la CLI (`store`, `doctor`, `context`, `workset`, `install`, `version`).
- **Página de migración** nueva en Guías: «Migrar de OpenSpec 1.x a 2.x» (equivalencias `/opsx:*` → skills, `openspec update --dry-run`, qué se borra y qué se conserva).
- **Docs de proyecto**: `07-novedades-openspec-1.14.md` se sustituye por `07-novedades-openspec-2.md`; el roadmap y los prompts usan la nueva invocación.
- **BREAKING (spec)**: la fixture y la comprobación de la referencia pasan de `/opsx:*` a skills; la versión fijada en CI cambia.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `calidad`: versión de OpenSpec fijada en CI (1.14.0 → 2.2.0).
- `contenido`: la referencia de comandos se valida contra las skills de 2.x en lugar de `/opsx:*`; nueva guía de migración.

## Fuera de alcance

- Cambiar las URL existentes (p. ej. `/guias/flujo-opsx/`): se conservan para no romper enlaces; ver Preguntas abiertas.
- Requisitos de `landing` que nombran `/opsx:*` (terminal, ciclo, infografía): los modifica o retira `w18-rediseno-visual`, todavía abierto. Se tratarán al archivar w18 para no crear deltas en conflicto.
- Funciones nuevas de 2.x más allá de documentarlas (stores, worksets): sin guía propia en este change.
- Contenido extraído del libro de Canales: solo se cita como fuente en Recursos; derechos reservados.

## Impact

- **JavaScript de cliente**: ninguno nuevo.
- **Terceros / almacenamiento**: sin cambios. Sin impacto LSSI-CE/RGPD.
- **Dependencias**: OpenSpec CLI 2.2.0 global en CI y en local (requiere Node.js compatible; comprobar en design).
- **Changes abiertos** (`w11`, `w16`, `w18`, `chore-cobertura-escenarios`): sus artefactos mencionan `/opsx:*`; hay que decidir si se archivan antes o se migran.

## Preguntas abiertas

1. ~~¿Se archivan los changes abiertos antes o se migran en caliente?~~ **Decidido (28/11/2026)** según su avance:
   - `w18-rediseno-visual` (24/28), `w11-legal-y-analitica` (9/10) y `chore-cobertura-escenarios` (9/10): se terminan y archivan **antes** de aplicar w19. Tras archivar w18, sus requisitos de `landing` con `/opsx:*` se migran dentro de w19.
   - `w16-caso-completo-reservas` (0/21): no bloquea; sus artefactos se reescriben a la sintaxis 2.x antes de su `apply`.
2. ¿Se renombra `/guias/flujo-opsx/` (p. ej. a `/guias/flujo/`) con redirección 301, o se mantiene la URL?
3. ¿El sitio enseña solo 2.x o mantiene una nota/tabla para lectores en 1.x?
4. ¿Se fija 2.2.0 o la última 2.x disponible en el momento del apply?
