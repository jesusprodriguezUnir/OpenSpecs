Fuera de roadmap: la Receta 4 de `/guias/recetas/` se queda corta para trabajar con varios changes en paralelo y afirma que no hay conflictos, cuando sí los hay al archivar.

# Proposal

## Why

La Receta 4 («cambios en paralelo») solo enseña `git worktree add` y `openspec list`. Dice que «no hay conflictos» entre changes, y eso solo es cierto mientras cada uno vive en su carpeta: cuando dos changes modifican la misma capability, el segundo que se archiva choca en `openspec/specs/`. El lector no tiene el ciclo completo ni sabe cómo evitar ese choque.

## What Changes

- Se amplía la Receta 4 de `/guias/recetas/` con el ciclo completo de trabajo en paralelo con git worktrees, sobre el dominio de gestión de reservas:
  - crear un worktree y una rama por change desde la rama principal;
  - instalar dependencias en cada worktree y usar una sesión de agente por worktree;
  - tener en cuenta los puertos cuando hay dos servidores de desarrollo a la vez;
  - archivar de uno en uno: archivar el primero, integrarlo, rebasar el segundo sobre la rama principal y archivarlo después;
  - limpiar con `git worktree remove`.
- Se corrige la afirmación «no hay conflictos»: los changes no se pisan mientras están activos, pero pueden chocar al archivar si tocan la misma capability.
- Los comandos nuevos van en pestañas PowerShell y bash, igual que el resto de la página.
- No añade JavaScript de cliente, terceros ni almacenamiento en el navegador. No hay impacto LSSI-CE/RGPD.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `contenido`: se añade un requisito que fija la estructura verificable de la receta de cambios en paralelo (comandos para crear y eliminar el worktree, en las dos variantes de shell, y el aviso de conflicto al archivar).

## Fuera de alcance

- Una página o guía nueva, o cambios en el sidebar o en la cadena «Siguiente paso».
- Documentar el flujo de trabajo del propio repositorio en `docs/proyecto/05-convenciones.md`.
- Cambios en `/agentes/claude-code/`, más allá de lo que ya enlaza.
- Automatizar worktrees con scripts o comandos de OpenSpec que no existen.

## Impact

- `src/content/docs/guias/recetas.mdx` (Receta 4).
- `tests/e2e/guias.spec.ts`: un test nuevo para el requisito.
- `openspec/specs/contenido/spec.md`, al archivar.

## Preguntas abiertas

Ninguna.
