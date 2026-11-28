## MODIFIED Requirements

### Requirement: Referencia de comandos coherente con la CLI fijada
El repositorio SHALL versionar una fixture con la salida de ayuda de la CLI de OpenSpec y la lista de skills que instala `openspec init`, para la versión indicada en `openspecVersion` de las páginas de comandos. La comprobación SHALL fallar si `/referencia/cli/` documenta un comando o flag de `openspec` que no está en la fixture, si `/referencia/comandos-chat/` documenta una skill que no está en la fixture, si `/referencia/comandos-chat/` presenta un comando `/opsx:*` como vigente, o si la versión de la fixture no coincide con `openspecVersion` de esas páginas.

#### Scenario: Comando inexistente en la referencia CLI
- **WHEN** `/referencia/cli/` documenta `openspec deploy` y la fixture no contiene ese comando
- **THEN** la comprobación falla e identifica `deploy`

#### Scenario: Flag inexistente en la referencia CLI
- **WHEN** `/referencia/cli/` documenta `openspec archive --force-all` y la fixture no contiene ese flag para `archive`
- **THEN** la comprobación falla e identifica el comando y el flag

#### Scenario: Comando de chat inexistente
- **WHEN** `/referencia/comandos-chat/` documenta `/openspec-deploy` y la fixture no contiene esa skill
- **THEN** la comprobación falla e identifica `/openspec-deploy`

#### Scenario: Comando de chat retirado
- **WHEN** `/referencia/comandos-chat/` presenta `/opsx:propose` como comando vigente
- **THEN** la comprobación falla e identifica `/opsx:propose`

#### Scenario: Versión de la fixture distinta de la página
- **WHEN** la fixture corresponde a la versión 2.2.0 y `/referencia/cli/` declara `openspecVersion: "1.14.0"`
- **THEN** la comprobación falla e indica ambas versiones

#### Scenario: Comandos principales documentados
- **WHEN** se carga `/referencia/cli/`
- **THEN** cada comando de primer nivel de la fixture, salvo `help`, aparece en la página

## ADDED Requirements

### Requirement: Guía de migración de 1.x a 2.x
El sitio SHALL publicar en el grupo Guías una página de migración de OpenSpec 1.x a 2.x con frontmatter de guía completo, una tabla de equivalencias entre cada comando `/opsx:*` de 1.x y su skill en 2.x, y los comandos `openspec update --dry-run` y `openspec update` con variantes PowerShell y bash.

#### Scenario: Guía de migración publicada
- **WHEN** se carga la página de migración en el sitio construido
- **THEN** responde con contenido propio, aparece en el grupo Guías del sidebar y su cabecera de metadatos muestra una versión de OpenSpec 2.x

#### Scenario: Tabla de equivalencias completa
- **WHEN** se compara la tabla de equivalencias con la lista de comandos `/opsx:*` de la fixture de 1.x conservada para la migración
- **THEN** cada comando `/opsx:*` tiene una fila con su skill equivalente o la indicación «sin equivalente»
