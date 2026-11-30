# 07 · Diferencias entre la KB y OpenSpec 2.2.0

Sustituye a `07-novedades-openspec-1.14.md`. Lo siguiente se ha **observado en la CLI 2.2.0** (fijada en CI y en `package.json` de la guía de instalación) con `openspec --help`, con la fixture `tests/fixtures/openspec-cli-2.2.0.json` y con una instalación de prueba aislada. Los nombres de comandos y skills salen de esa salida, no de la documentación.

## Chat: de `/opsx:*` a skills `/openspec-*`

En 2.x los flujos se invocan como skills. El perfil core instala 6 y el perfil ampliado (`openspec config profile`) añade otras 6, más el router:

| Workflow | Perfil | Skill en 2.2.0 | Equivalente 1.14 |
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

`openspec --help` (2.2.0) lista: `version`, `init`, `update`, `install`, `list`, `view`, `change`, `archive`, `spec`, `config`, `schema`, `store`, `doctor`, `context`, `workset`, `validate`, `show`, `feedback`, `completion`, `status`, `instructions`, `templates`, `schemas`, `new`, `help`.

Cambios relevantes frente a 1.14:

- `openspec init` acepta `--scope global|project`. Sin `--scope`, escribe en las carpetas globales de skills.
- `openspec update` acepta `--dry-run`, `--json` y `--force`. Úsalo siempre con `--dry-run` antes.
- `openspec config` gestiona el perfil de workflows (`profile`, `list`, `set`).

## Riesgo observado: `update` escribe en el global

En nuestra prueba, `openspec update` ejecutado dentro del repositorio también actualizó y borró skills en `~/.agents/skills` y `~/.claude/skills`. Por eso el procedimiento de la guía de migración es `--dry-run` primero y comprobar las carpetas globales después. Hasta que se confirme el comportamiento con el fabricante, cualquier ejecución de `init` o `update` en pruebas debe aislar `HOME`, `USERPROFILE`, `APPDATA` y `XDG_CONFIG_HOME`.

## Impacto en la web

- La referencia de comandos de chat (`/referencia/comandos-chat/`) documenta solo skills 2.x, comprobadas contra la fixture.
- La referencia CLI (`/referencia/cli/`) se contrasta con la fixture de la versión fijada.
