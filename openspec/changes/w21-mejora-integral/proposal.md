Fuera de roadmap: auditoría integral de la web (24/12/2026) pedida por el autor, con corrección de lo encontrado.

# Proposal

## Why

La web enseña a usar OpenSpec, pero varios de sus ejemplos fallan al copiarlos: el bloque `lifecycle` es inválido, una regla de la plantilla de `config.yaml` se ignora sin que nadie lo note y dos deltas `MODIFIED` no pasan `openspec validate --strict`. Ningún test los ejecutaba contra la CLI real, así que cada subida de versión podía romper más.

La auditoría encontró además defectos visibles (Markdown sin interpretar en «Cómo se hizo», subrayados partidos en móvil), casillas sin nombre accesible, títulos poco útiles en buscadores y una versión documentada (2.3.0) por detrás de la publicada (2.4.2).

## What Changes

- **Ejemplos ejecutables**: `npm run examples:check` extrae los ejemplos de `config.yaml`, specs y deltas de la web y los valida con la CLI fijada. Bloquea la CI.
- **Correcciones de contenido** comprobadas con OpenSpec 2.3.0 y 2.4.2:
  - `lifecycle` con `actions` y `triggers`; `operations.*.guidance` como lista; reglas con `: ` entre comillas.
  - Los `MODIFIED` conservan todos los escenarios; la spec de ejemplo incluye `## Purpose`.
  - Los refactors declaran `skip_specs: true` en `.openspec.yaml`; sin él, `validate --all --strict` falla mientras el change está activo.
  - Node.js ≥ 22.20 (no 20.19) para instalar con npm; 7 skills en `.agents/skills/`, enlazadas desde `.claude/skills/`, con aviso para Windows.
  - Operación `RENAMED`, que la portada mencionaba y ninguna guía explicaba, y títulos de escenario inmutables.
  - Hook `Stop` sin bucles; servidor MCP de Azure DevOps con versión fijada; alternativa a CODEOWNERS en Azure Repos; plantilla con .NET 10.
- **OpenSpec 2.4.2**: CI, fixture, páginas, presets y copias de store por worktree. Un test impide que convivan versiones distintas.
- **SEO**: título propio en la portada y `seoTitle` opcional, `lastmod` en el sitemap y autor e imagen en `TechArticle`.
- **Consumo por agentes**: `/llms.txt` y `/llms-full.txt`, generados desde las mismas páginas.
- **Navegación**: enlace para proponer cambios en cada página y enlace al repositorio en la cabecera.
- **Accesibilidad y aspecto**: axe sobre todas las páginas publicadas en ambos temas y corrección de lo detectado, incluido `/manual/`, ilegible en parte con el tema oscuro (contraste 1,15:1).
- **Dependencias**: Astro 7.5.3, Starlight 0.43.4 y `@astrojs/sitemap` 3.7.8.

## Fuera de alcance

- Los changes abiertos `w11-legal-y-analitica`, `w16-caso-completo-reservas`, `w18-rediseno-visual` y `chore-actualizar-dependencias`.
- `docs/openspec-kb/` (histórico) y las skills de OpenSpec versionadas en el repositorio (`openspec update` se hace aparte).
- Activar Web Analytics en Vercel (tarea 5.1 de w11): hoy `/_vercel/insights/script.js` responde 404 en producción.
- Dominio propio, versión en inglés y páginas nuevas en el sidebar.

## Capabilities

### New Capabilities

_(Ninguna.)_

### Modified Capabilities

- `calidad`: versión fijada de OpenSpec, ejemplos ejecutables, versión única y accesibilidad en todas las páginas.
- `contenido`: fixture 2.4.2, `RENAMED`, refactor válido y exportación para agentes.
- `seo`: títulos, `lastmod` y `TechArticle`.
- `navegacion`: enlaces al repositorio.
- `showcase`: resúmenes con formato.

## Impact

- **Código**: `src/lib/`, `src/route-middleware.ts`, `src/pages/llms*.txt.ts`, `src/styles/custom.css`, `astro.config.mjs`, `scripts/doc-examples.mjs`, `.github/workflows/ci.yml`.
- **Contenido**: las 23 guías y páginas de referencia, `src/data/resources.yaml` y el manual PDF.
- **JavaScript de cliente, terceros y almacenamiento (LSSI-CE/RGPD)**: no añade scripts, terceros, cookies ni almacenamiento. El enlace a GitHub es un enlace normal. Sin impacto.

## Preguntas abiertas

- ¿Se activa Web Analytics o se retira el script? Mientras siga en 404, la política de privacidad describe una analítica que no funciona.
- El recorrido «Equipo» está marcado como recomendado en la portada, aunque quien llega sin conocer OpenSpec necesita «Inicio». Es una decisión previa (w18) y no se toca.
