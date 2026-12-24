# Design

## Context

Sitio estático con Astro y Starlight (ADR-0001). `tests/unit/cli-reference.test.ts` ya compara comandos y flags con una fixture, pero no mira el contenido de los bloques YAML ni las specs de ejemplo, que es donde estaban los errores.

## Goals / Non-Goals

**Goals:** que un ejemplo roto no pueda publicarse, que la versión de OpenSpec sea una sola y corregir lo que la auditoría ha demostrado con pruebas.

**Non-Goals:** rediseñar la web, añadir islas de cliente u overrides nuevos.

## Decisions

### D1. Validar los ejemplos con la CLI real
`scripts/doc-examples.mjs` monta un proyecto temporal con los bloques cuyo `title` es una ruta de `openspec/` y ejecuta la CLI. Va en el job `openspec`, que ya la instala, y no necesita `npm ci`.
- *Alternativa descartada*: reimplementar las reglas en Vitest. Duplicaría el validador y se desfasaría con cada versión.
- *Convención*: un bloque con `title="openspec/…"` es un ejemplo ejecutable. Los fragmentos parciales no llevan ese título.
- La CLI ignora una regla mal formada y termina con código 0, así que el script también busca los avisos en la salida de `openspec instructions`.
- Las líneas marcadas con `del={n}` se quitan antes de validar: solo ilustran la versión anterior.

### D2. Versión única sin constante global
Un test compara la versión de la CI con cada `openspecVersion` y cada `@fission-ai/openspec@x.y.z` de la web.
- *Alternativa descartada*: inyectar la versión desde una constante. `openspecVersion` significa «revisado contra esta versión»: subirla sola ocultaría una revisión que no se ha hecho.

### D3. `seoTitle` separado del `h1`
El `h1` y el sidebar siguen cortos; el `<title>` y `og:title` usan `seoTitle` si existe. Se aplica en el route middleware, sin override de `Head`.

### D4. `llms.txt` propio
Dos endpoints estáticos sobre la colección `docs`, con un conversor pequeño de los componentes usados (`Tabs`, `TabItem`, `Aside`).
- *Alternativa descartada*: el plugin `starlight-llms-txt`. Añade una dependencia para algo que aquí ocupa un módulo, y habría que mantenerlo al día con Starlight.
- Si aparece un componente no contemplado, el build falla en lugar de publicar JSX.

### D5. Accesibilidad de listas de comprobación
Las casillas de GFM no tienen nombre accesible. `Checklist.astro` envuelve la lista y convierte cada elemento en un `<label>` durante el build, sin JavaScript de cliente.
- *Alternativa descartada*: un plugin del procesador Markdown. Obligaría a fijar y configurar `@astrojs/markdown-satteri`, que hoy gestionan Astro y Starlight por su cuenta.

### D6. Vulnerabilidades restantes
`npm audit` mantiene avisos en `svgo` → `css-select` → `domutils` a través de Astro. Son de denegación de servicio al procesar documentos hostiles, y el build solo procesa SVG propios. No se fuerza un `overrides` con un salto de versión mayor: se retirarán al actualizar Astro.

## Risks / Trade-offs

- **El conversor de `llms-full.txt` depende de cómo se escriben los MDX** → tests unitarios y fallo del build ante JSX desconocido.
- **axe sobre todas las páginas alarga los E2E** → un solo test por tema, sin repetir navegación.
- **Archivar junto a w18 abierto**: ambos tocan `calidad` y `contenido`, pero en requisitos distintos.
