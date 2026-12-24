# 07 · Diferencias entre la KB y OpenSpec 2.4.2

Sustituye a `07-novedades-openspec-1.14.md` y amplía la revisión previa de 2.2.0. Lo siguiente se ha **observado en la CLI 2.4.2** (fijada en CI y en la guía de instalación) con `openspec --help`, `openspec lifecycle --help`, `openspec init --help`, la fixture `tests/fixtures/openspec-cli-2.4.2.json` y una instalación de prueba aislada. Los nombres de comandos y skills salen de esa salida, no de suposiciones.

## Chat: de `/opsx:*` a skills `/openspec-*`

En 2.x los flujos se invocan como skills. El perfil core instala 6 y el perfil ampliado (`openspec config profile`) añade otras 6, más el router `/openspec`:

| Workflow | Perfil | Skill en 2.4.2 | Equivalente 1.14 |
|---|---|---|---|
| propose | core | `/openspec-propose` | `/opsx:propose` |
| explore | core | `/openspec-explore` | `/opsx:explore` |
| apply | core | `/openspec-apply-change` | `/opsx:apply` |
| update | core | `/openspec-update-change` | `/opsx:update` |
| sync | core | `/openspec-sync-specs` | `/opsx:sync` |
| archive | core | `/openspec-archive-change` | `/opsx:archive` |
| new | ampliado | `/openspec-new-change` | `/opsx:new` |
| continue | ampliado | `/openspec-continue-change` | `/opsx:continue` |
| ff | ampliado | `/openspec-ff-change` | `/opsx:ff` |
| verify | ampliado | `/openspec-verify-change` | `/opsx:verify` |
| onboard | ampliado | `/openspec-onboard` | `/opsx:onboard` |
| bulk-archive | ampliado | `/openspec-bulk-archive-change` | `/opsx:bulk-archive` |
| (router) | — | `/openspec` | — |

Los `/opsx:*` ya no se generan. La guía de migración para lectores 1.x está en `src/content/docs/guias/migracion-2x.mdx`.

## CLI: comandos de primer nivel

`openspec --help` (2.4.2) lista 27 comandos (26 + `help`): `version`, `init`, `update`, `install`, `list`, `view`, `change`, `archive`, `spec`, `config`, `preset`, `schema`, `store`, `doctor`, `context`, `workset`, `validate`, `show`, `feedback`, `completion`, `status`, `instructions`, `lifecycle`, `templates`, `schemas`, `new`, `help`.

Novedades relevantes en 2.x:

- **Presets (2.4)**: `openspec preset add`, `update` y `extract` comparten schema, contexto, reglas y acciones entre repositorios. Las versiones anteriores ignoran el enlace sin avisar.
- **Copias de store por worktree (2.4)**: `store: { id, checkout: dedicated }` en `config.yaml`, y `openspec store bind` / `unbind`.
- **`skillsScope` (2.4.1)**: `init --scope project` lo guarda en `config.yaml`.

- **Lifecycle Actions (2.3.0)**: bloque `lifecycle` en `openspec/config.yaml`, con `actions` y `triggers`, y modos `auto` y `suggest`, e inspección de solo lectura con `openspec lifecycle actions [--at <hook>] [--json] [--store <id>]`.
- **Instalación autónoma sin Node.js**: `openspec install [version]` y scripts oficiales (`install.ps1` / `install.sh`).
- **`openspec init`**: admite `--scope global|project` (por defecto escribe en las carpetas globales de skills), `--language <idioma>`, `--copilot-cloud` / `--no-copilot-cloud` y más de 80 herramientas en `--tools`.
- **`openspec update`**: acepta `--dry-run`, `--json` y `--force`. Úsalo siempre con `--dry-run` antes.
- **`openspec config`**: gestiona el perfil de workflows (`profile`, `list`, `set`, `get`, `unset`, `reset`, `edit`, `path`).
- **Multi-repo (Beta)**: `openspec store` (`setup`, `register`, `unregister`, `remove`, `list`, `doctor`), `openspec workset` (`create`, `list`, `open`, `remove`), `openspec doctor` y `openspec context`.

## Riesgo resuelto en 2.3: `update` escribía en el global

Hasta la 2.2, `openspec update` ejecutado dentro del repositorio también tocaba `~/.agents/skills` y `~/.claude/skills`. Comprobado con la 2.4.2 en un entorno aislado: ya no lo hace si el proyecto tiene skills propias. Se mantiene la precaución: el procedimiento de la guía de migración es `--dry-run` primero y comprobar las carpetas globales después. Cualquier ejecución de `init` o `update` en pruebas debe aislar `HOME`, `USERPROFILE`, `APPDATA` y `XDG_CONFIG_HOME`.

## Impacto en la web

- La referencia de comandos de chat (`/referencia/comandos-chat/`) documenta solo skills 2.x, comprobadas contra la fixture `2.4.2`.
- La referencia CLI (`/referencia/cli/`) se contrasta con `tests/fixtures/openspec-cli-2.4.2.json`.
