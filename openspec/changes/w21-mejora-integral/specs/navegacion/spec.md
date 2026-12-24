# Spec Delta

## ADDED Requirements

### Requirement: Enlaces al repositorio
Cada página de guía y de referencia SHALL ofrecer un enlace para proponer cambios sobre su fichero fuente en GitHub, y la cabecera SHALL enlazar al repositorio. La portada, las páginas legales y la 404 SHALL NOT ofrecer el enlace de edición.

#### Scenario: Enlace de edición en una guía
- **WHEN** se carga `/guias/recetas/`
- **THEN** hay un enlace «Edita esta página» al fichero `src/content/docs/guias/recetas.mdx` del repositorio

#### Scenario: Repositorio en la cabecera
- **WHEN** se carga una guía en escritorio
- **THEN** la cabecera contiene un enlace al repositorio con nombre accesible

#### Scenario: Páginas sin enlace de edición
- **WHEN** se cargan `/`, `/legal/privacidad/` y la 404
- **THEN** ninguna contiene un enlace de edición
