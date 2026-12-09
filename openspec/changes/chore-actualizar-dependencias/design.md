# Design

## Context

Ver `proposal.md` (Why) para la motivación y la lista de versiones.

Estado actual que condiciona el enfoque:

- Todas las dependencias directas, salvo `sharp`, están fijadas a versión exacta (ADR-0001, `docs/proyecto/02-adr-0001-stack.md`).
- El sitio tiene cuatro overrides de Starlight (`Hero`, `PageTitle`, `Footer`, `PageSidebar` en `src/components/overrides/`) y quince componentes o páginas con `<style>` con ámbito. El rediseño de w18 apoya parte de su aspecto en hojas globales que compiten en especificidad con los estilos con ámbito de Starlight.
- Hasta Starlight 0.42.x, Starlight forzaba `scopedStyleStrategy: "where"` (`:where(.astro-HASH)`, especificidad cero). Desde 0.43.0 respeta la opción de `astro.config.mjs` y, si no se define, aplica la de Astro: `attribute` (`[data-astro-cid-HASH]`, especificidad de un atributo).
- No hay tests de regresión visual (ningún `toHaveScreenshot`). Los E2E de Playwright y axe verifican estructura, enlaces y contraste, no la apariencia completa.
- La CI usa `node-version: 22` (la última 22.x disponible). En local se usa Node 24.21.0.

## Goals / Non-Goals

**Goals:**

- Que `npm audit` termine sin vulnerabilidades altas ni moderadas.
- Que el HTML y el CSS efectivo del sitio construido no cambien de forma perceptible, de modo que las specs actuales sigan siendo la red de regresión sin tocarlas.

**Non-Goals:**

- Aprovechar funciones nuevas de Astro 7.4 (`--timings`, `experimental.parallelPrerender`, correcciones de CSP). Cualquiera de ellas irá en su propio change.
- Cambiar la estrategia de estilos con ámbito del proyecto.

## Decisions

### D1. Fijar `scopedStyleStrategy: "where"` en `astro.config.mjs`

Se conserva el comportamiento que el sitio tenía con Starlight 0.42.x, ahora de forma explícita en la configuración.

- **Alternativa descartada: adoptar `attribute`.** Sube la especificidad de todos los estilos con ámbito, los de Starlight incluidos, y puede hacer que reglas globales del rediseño dejen de aplicarse. Sin tests visuales, la única forma de detectarlo es una revisión manual página a página, que no cabe en un change de dependencias. Si algún día se quiere adoptar, será un change propio con capturas de referencia.
- **Coste:** un ajuste de configuración que antes era implícito. Se documenta con un comentario que remite a Starlight 0.43.0.

### D2. Una sola subida para todas las dependencias directas, sin dependencias nuevas

Se actualizan juntos `astro`, Starlight, sitemap y check, y además `@playwright/test`, `vitest` y las dos fuentes. `@axe-core/playwright` se queda en 4.13.0 (ver D6).

- **Alternativa descartada: un change por paquete.** Habría cinco PRs con el mismo ciclo de build y E2E, y `astro`, Starlight y `@astrojs/check` no se pueden subir por separado sin pasar por combinaciones que nadie ha probado.
- Las transitivas se corrigen regenerando el lockfile, no con `overrides` en `package.json`. Solo se recurrirá a `overrides` si, después de regenerar, alguna vulnerabilidad sigue sin resolverse, y se justificaría en este mismo documento.

### D3. Versiones exactas y TypeScript fuera

Se escriben las versiones nuevas sin `^` ni `~`, por coherencia con el ADR-0001. `typescript` se queda en 6.0.3: la 7.x es un cambio de versión mayor del compilador y no corrige ninguna vulnerabilidad.

### D4. Actualizar la referencia de versión del ADR-0001

`docs/proyecto/02-adr-0001-stack.md:41` cita `"@astrojs/starlight": "0.42.5"` como ejemplo de versión fijada. Se cambia a `0.43.2` para que el ADR no contradiga a `package.json`. Ninguna decisión del ADR cambia, así que no hace falta un ADR nuevo. El ADR-0002 (`08-adr-0002-overrides.md:5`) conserva 0.42.5, porque es el contexto histórico de esa decisión.

### D5. Excepción a D2: `overrides` de `@astrojs/astro2tsx` a 0.1.5

Decisión tomada durante la implementación. `@astrojs/check` 0.9.12 arrastra `@astrojs/language-server` 2.17.3, que acepta `@astrojs/astro2tsx` `^0.1.2` y resuelve a la 0.1.6, publicada el 2026-12-07. Esa versión depende de `@emnapi/runtime` 2.0.0-beta.3, pero el lockfile coloca `@emnapi/runtime` 1.11.3 en la raíz y `@napi-rs/wasm-runtime` resuelve esa. El binding WASM no se carga, `convertToTsx` queda `undefined` y `npx astro check` falla. Aislada en un proyecto vacío, la 0.1.6 sí funciona: el fallo depende de cómo se disponga el árbol de dependencias, y la CI lo reproduciría porque instala desde el lockfile. Las versiones 0.1.3 a 0.1.5 funcionan.

- Se añade `"overrides": { "@astrojs/astro2tsx": "0.1.5" }` en `package.json`. Es temporal: se retira cuando una versión posterior de `astro2tsx` o de `@astrojs/language-server` resuelva el desajuste.
- **Alternativa descartada: quedarse en `@astrojs/check` 0.9.10.** Su `language-server` acepta el mismo rango, así que cualquier regeneración del lockfile vuelve a traer la 0.1.6. No evita el problema, solo lo aplaza.

### D6. `@axe-core/playwright` se queda en 4.13.0

Decisión tomada durante la implementación. axe-core 4.14 saca la regla `label-content-name-mismatch` del grupo `experimental` y la activa por defecto. La regla falla en el botón de búsqueda de Starlight (`button[data-open-modal]`), cuyo `aria-label="Buscar"` no incluye el atajo `Ctrl K` visible (WCAG 2.5.3), y con ella 9 E2E de accesibilidad. El marcado del botón es idéntico en Starlight 0.42.5 y 0.43.2: la violación ya existía y lo único nuevo es que se detecta.

- Se mantiene 4.13.0, que no tiene vulnerabilidades, para que este change no cambie ni el comportamiento ni la verja de tests.
- **Alternativas descartadas:** excluir el botón de la regla en `tests/e2e/axe.ts`, que debilita la verja sobre un elemento de terceros, y sobrescribir el componente `Search`, que contradice el ADR-0002 y amplía el alcance.
- La violación real queda como ítem aparte (ver «Workflow follow-up» en `tasks.md`).

## Risks / Trade-offs

- [Cambios visuales sutiles pese a D1, por otras correcciones de 0.43 como el icono de `<Aside>` de 0.43.1] → Revisión manual con `npm run preview` de la portada, una guía con banner de progreso y «Comandos de esta página», `/como-se-hizo/` y `/manual`, en modo claro y oscuro.
- [El override `ThemeSelect` cambió en 0.43.0] → El proyecto no lo sobrescribe. Se comprueba que el selector de tema sigue funcionando en la revisión manual.
- [Node: Astro 7.4.2 exige ≥ 22.23.4] → La CI usa la última 22.x, que lo cumple. En Vercel hay que comprobar la versión de Node del proyecto antes de hacer merge (ver Open Questions).
- [Astro 7.4.5 hace que fallen los nombres de etiqueta dinámicos inválidos y 7.4.14 cambia el escapado de valores que no son cadenas] → El build y los E2E lo detectan. Si algún componente falla, se corrige en este mismo change, porque el objetivo es conservar el comportamiento.
- [`astro check` sale con código 1 si falta `@astrojs/check` o `typescript` desde 7.4.6] → Ambos son `devDependencies` instaladas, así que no afecta.
- [Caché de navegadores de Playwright en CI] → Se invalida una vez por el cambio de versión. Solo cuesta tiempo.

## Migration Plan

1. Actualizar `package.json` y regenerar el lockfile (`npm install`).
2. Aplicar D1 en `astro.config.mjs`.
3. Ejecutar `npm audit`, build, `astro check`, los tests unitarios, los E2E y `openspec validate`.
4. Hacer la revisión visual manual.
5. Comprobar la versión de Node.js en Vercel y revisar el despliegue de preview de la PR.

**Rollback:** revertir el commit restaura `package.json`, `package-lock.json` y `astro.config.mjs`. No hay migración de datos.

## Open Questions

- Versión de Node.js configurada en el proyecto de Vercel. Es una comprobación manual que no cambia el enfoque: si es anterior a 22.23.4, se sube en la configuración del proyecto antes del merge.
