# OpenSpec desde cero

Guía web en español para aprender a usar [OpenSpec](https://openspec.dev) desde cero, construida con **Astro + Starlight** y desarrollada, a su vez, **con OpenSpec**.

Publicada en <https://openspec-ochre.vercel.app> · Manual en PDF: [`/manual-openspec.pdf`](https://openspec-ochre.vercel.app/manual-openspec.pdf).

## Requisitos

- Node.js ≥ 22.20 (Astro 7 y OpenSpec CLI)
- OpenSpec CLI 2.4.2 (la misma que fija la CI; requiere Node.js ≥ 22.20): `npm i -g @fission-ai/openspec@2.4.2`
- Claude Code
- Opcional: [lychee](https://github.com/lycheeverse/lychee) para `npm run links`

## Comandos

| Comando | Acción |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run check` | Tipos y esquema de contenido (`astro check`) |
| `npm run test:unit` | Tests unitarios (Vitest) |
| `npm run test:e2e` | Tests E2E y de accesibilidad (Playwright contra `astro preview`) |
| `npm run test` | Unitarios y después E2E |
| `npm run links` | Enlaces internos de `dist/` (requiere `npm run build` y lychee) |
| `npm run snapshot:openspec` | Regenera la fixture de `openspec --help` en `tests/fixtures/` |
| `npm run manual:pdf` | Regenera `public/manual-openspec.pdf` y su hash |
| `npm run manual:check` | Falla si el PDF no corresponde al contenido actual |
| `npm run examples:check` | Valida con la CLI los ejemplos de OpenSpec publicados en la web |
| `openspec validate --all --strict --no-interactive` | Valida specs y changes |
| `npm run scenarios:check` | Cada Scenario de `openspec/specs/` tiene un test (línea base en `tests/escenarios-sin-test.json`) |

## Comprobar enlaces

`npm run links` usa [lychee](https://github.com/lycheeverse/lychee) en modo offline (solo enlaces internos y fragmentos). Instálalo una vez:

```powershell
winget install lycheeverse.lychee
```

```bash
cargo install lychee   # o: brew install lychee
```

Sin lychee, `npm run links` falla con un mensaje claro y los tests de enlaces de `tests/unit/` se saltan en local (en CI siempre se ejecutan).

## Cómo se trabaja

1. Elige el siguiente change en [`docs/proyecto/04-roadmap-de-changes.md`](docs/proyecto/04-roadmap-de-changes.md) (fuera del roadmap: `/openspec-propose fix-<slug>` o `chore-<slug>`).
2. En Claude Code: `/roadmap-propose NN` → revisa proposal y delta specs **antes** de aplicar.
3. `/openspec-apply-change` → subagente `spec-verifier` → `/openspec-archive-change` (el archive va en la misma PR, en un commit propio).
4. PR contra `main` (plantilla incluida) → CI verde → merge *squash*.

Cambios solo editoriales (redacción, erratas, documentación del repo): sin change, PR con etiqueta `no-spec`.

Detalles en [`docs/proyecto/05-convenciones.md`](docs/proyecto/05-convenciones.md). Diferencias entre la KB (1.13) y la CLI actual: [`docs/proyecto/07-novedades-openspec-2.md`](docs/proyecto/07-novedades-openspec-2.md).

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) ejecuta jobs independientes y bloqueantes: validación de specs y de los ejemplos publicados (`openspec validate --strict`, `examples:check`), cobertura de escenarios, `astro check` + build + `manual:check`, tests unitarios, E2E/a11y y enlaces internos sobre `dist/`. Vercel despliega un preview por PR.

## Estructura

```
.
├── docs/
│   ├── proyecto/         # visión, ADRs, arquitectura de información, roadmap, convenciones, calidad
│   ├── openspec-kb/      # base de conocimiento (fuente editorial, escrita para OpenSpec 1.13)
│   └── bootstrap/        # ficheros del arranque inicial (histórico, no se mantiene)
├── openspec/             # specs (fuente de verdad), changes abiertos y archive/
├── src/content/docs/     # contenido publicado (Starlight)
├── scripts/              # manual PDF, snapshot de la CLI, cobertura de escenarios, enlaces
├── tests/                # unit/ (Vitest), e2e/ (Playwright + axe), fixtures de la CLI
├── .claude/              # skills de OpenSpec, comando /roadmap-propose, subagente spec-verifier
└── .github/              # CI y plantilla de PR
```

`CLAUDE.md` y `AGENTS.md` tienen el mismo contenido (uno por agente): si cambias uno, cambia el otro.

## Estado

Changes abiertos en `openspec/changes/`: `w11-legal-y-analitica` (falta activar Web Analytics en Vercel), `w18-rediseno-visual` `w16-caso-completo-reservas` (sin empezar), `chore-actualizar-dependencias` (verificación final) y `w21-mejora-integral`. El resto está archivado en `openspec/changes/archive/`.
