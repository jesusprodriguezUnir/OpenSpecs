# Spec Delta

## ADDED Requirements

### Requirement: Receta de cambios en paralelo con worktrees
La sección de cambios en paralelo de `/guias/recetas/` SHALL mostrar los comandos para crear (`git worktree add`) y eliminar (`git worktree remove`) un worktree, en pestañas "PowerShell" y "bash". SHALL avisar de que dos changes que modifican la misma capability pueden entrar en conflicto al archivarse.

#### Scenario: Comandos de ciclo de vida del worktree
- **WHEN** se carga `/guias/recetas/`
- **THEN** la sección de cambios en paralelo contiene `git worktree add` y `git worktree remove` en sus pestañas "PowerShell" y "bash"

#### Scenario: Aviso de conflicto al archivar
- **WHEN** se carga `/guias/recetas/`
- **THEN** la sección de cambios en paralelo menciona `openspec/specs/` y que el conflicto aparece al archivar
