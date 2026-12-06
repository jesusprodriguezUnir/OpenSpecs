# Tasks

## 1. Contenido

- [x] 1.1 Reescribir la Receta 4 de `src/content/docs/guias/recetas.mdx`: corregir «no hay conflictos», lista numerada del ciclo (crear worktree desde la rama principal, dependencias, una sesión de agente por worktree, puertos, archivar en serie con rebase, `git worktree remove`) y bloque `<Tabs syncKey="shell">` con PowerShell y bash. Verificación: `npm run build` sin errores y la página se ve en `npm run preview`.
- [x] 1.2 Añadir un `:::caution` sobre los conflictos en `openspec/specs/` al archivar dos changes que tocan la misma capability. Verificación: el aviso aparece en la página construida.
- [x] 1.3 Actualizar `lastReviewed` en el frontmatter de la página. Verificación: `npx astro check` en verde.

## 2. Tests

- [x] 2.1 Test E2E en `tests/e2e/guias.spec.ts` con título «Scenario: Comandos de ciclo de vida del worktree». Verificación: `npm run test:e2e` en verde.
- [x] 2.2 Test E2E en `tests/e2e/guias.spec.ts` con título «Scenario: Aviso de conflicto al archivar». Verificación: `npm run test:e2e` en verde y `npm run scenarios:check` en verde.

## 3. Cierre

- [x] 3.1 `npm run build`, `npx astro check` y `openspec validate --all --strict --no-interactive` en verde.

## Workflow follow-up

- Verificar con el subagente `spec-verifier` y archivar el change en la PR.
