# Design

## Context

La Receta 4 vive en `src/content/docs/guias/recetas.mdx` y ya usa `<Tabs syncKey="shell">` para los comandos (requisito «Comandos de Guías con variantes PowerShell y bash»). Las recetas son breves; ninguna pasa de una pantalla.

## Goals / Non-Goals

**Goals:**
- Ciclo completo y ordenado (crear → trabajar → archivar en serie → limpiar) sin romper el tono breve de recetas.

**Non-Goals:**
- Explicar git worktree a fondo: se enlaza a la documentación oficial de Git.

## Decisions

- **Ampliar la receta y no crear una guía nueva.** Alternativa descartada: una página `/guias/paralelo/`, que obliga a tocar el orden del sidebar y la cadena «Siguiente paso» por un contenido que cabe en una receta.
- **Lista numerada más un único bloque de pestañas con todo el ciclo** (`git worktree add`, `npm ci`, `git rebase`, `git worktree remove`). Alternativa descartada: un bloque de pestañas por paso, más ruido visual para comandos de una línea.
- **El aviso de conflicto va como `:::caution` de Starlight**, ya disponible y sin JS. No hace falta ningún override ni dependencia nueva (ADR-0001 se mantiene).
- **Test E2E en `tests/e2e/guias.spec.ts`**, junto al de pestañas de recetas, que localiza la sección por su encabezado y comprueba los textos de las dos pestañas.

## Risks / Trade-offs

- [La receta crece más que las demás] → máximo unas 6 líneas de lista y un bloque de comandos.
- [Los comandos de npm son del stack del lector, no de OpenSpec] → se presentan como ejemplo («instala las dependencias de tu proyecto, p. ej. `npm ci`»).
