# Spec Delta

## MODIFIED Requirements

### Requirement: Título con sufijo del sitio
El `<title>` de cada página de contenido SHALL terminar con el sufijo `| OpenSpec desde cero`. Una página MAY declarar `seoTitle`; en ese caso, `<title>` y `og:title` SHALL usarlo en lugar del título visible. El `<title>` de la portada SHALL describir el sitio sin repetir su nombre.

#### Scenario: Título de una página de guía
- **WHEN** se carga `/guias/formato-de-specs/`
- **THEN** el `<title>` termina en `| OpenSpec desde cero`

#### Scenario: Portada sin nombre repetido
- **WHEN** se carga `/`
- **THEN** el `<title>` contiene «OpenSpec desde cero» una sola vez y describe el contenido del sitio

#### Scenario: Título para buscadores
- **WHEN** se carga una página con `seoTitle`
- **THEN** `<title>` y `og:title` muestran ese texto y el `h1` conserva el título de la página

#### Scenario: Títulos únicos
- **WHEN** se recorren todas las páginas publicadas
- **THEN** no hay dos con el mismo `<title>`

### Requirement: Sitemap
El build SHALL generar `sitemap-index.xml` cuyo sitemap enlazado incluya la URL absoluta de cada página publicada y MUST NOT incluir la página 404. Las páginas con `lastReviewed` SHALL declarar `lastmod` con esa fecha.

#### Scenario: Página de guía presente en el sitemap
- **WHEN** se lee el sitemap enlazado desde `/sitemap-index.xml`
- **THEN** contiene la URL absoluta de `/empieza/primer-cambio/`

#### Scenario: La 404 no aparece en el sitemap
- **WHEN** se lee el sitemap enlazado desde `/sitemap-index.xml`
- **THEN** no contiene ninguna URL que termine en `/404/`

#### Scenario: Fecha de revisión en el sitemap
- **WHEN** se lee en el sitemap la entrada de una guía
- **THEN** su `lastmod` es la fecha `lastReviewed` de la página

#### Scenario: Página sin fecha de revisión en el sitemap
- **WHEN** se lee la entrada de `/recursos/`
- **THEN** no tiene `lastmod`

### Requirement: JSON-LD TechArticle en guías y referencia
Cada página bajo `/empieza/`, `/guias/`, `/agentes/`, `/equipo/` y `/referencia/` SHALL incluir un JSON-LD de tipo `TechArticle` con `headline` (título de la página), `description`, `url` (canónica), `inLanguage` `es-ES` y `dateModified` igual a `lastReviewed` en formato `YYYY-MM-DD`, `image` (la misma URL que `og:image`) y `author` de tipo `Person`. MUST NOT incluir `datePublished`. Las páginas fuera de esas secciones MUST NOT incluir `TechArticle`.

#### Scenario: TechArticle con dateModified de lastReviewed
- **WHEN** se genera el JSON-LD de una guía con `lastReviewed: 2026-09-15`
- **THEN** el `TechArticle` tiene `dateModified` `2026-09-15`, `inLanguage` `es-ES` y no tiene `datePublished`

#### Scenario: TechArticle en una página de referencia
- **WHEN** se carga una página bajo `/referencia/`
- **THEN** hay un JSON-LD de tipo `TechArticle` cuyo `url` coincide con la canónica

#### Scenario: Sin TechArticle fuera de guías
- **WHEN** se carga `/recursos/`
- **THEN** ningún JSON-LD es de tipo `TechArticle`

#### Scenario: TechArticle con autor e imagen
- **WHEN** se carga una guía
- **THEN** su `TechArticle` tiene un `author` con nombre y una `image` igual a `og:image`
