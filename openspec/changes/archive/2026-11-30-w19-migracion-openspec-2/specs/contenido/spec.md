## MODIFIED Requirements

### Requirement: Referencia de comandos coherente con la CLI fijada
El repositorio SHALL versionar una fixture de la CLI y comprobar contra ella `/referencia/cli/` y `/referencia/comandos-chat/`, incluida la versión declarada; cada discrepancia SHALL fallar la comprobación según sus escenarios.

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

### Requirement: Orden de Guías en el sidebar
El grupo Guías del sidebar SHALL listar sus páginas en este orden: Escribir specs, Flujo de OpenSpec de principio a fin, Recetas, Proyectos existentes (brownfield), config.yaml y schemas personalizados, Migrar de OpenSpec 1.x a 2.x.

#### Scenario: Orden de las páginas de Guías
- **WHEN** se carga `/guias/formato-de-specs/`
- **THEN** los enlaces del grupo Guías apuntan, en orden, a `/guias/formato-de-specs/`, `/guias/flujo-opsx/`, `/guias/recetas/`, `/guias/brownfield/`, `/guias/configuracion/` y `/guias/migracion-2x/`



### Requirement: Contenido incorporado de la base de conocimiento
`/equipo/adopcion/` y `/referencia/faq/` SHALL incluir el contenido incorporado de la base de conocimiento que fijan sus escenarios: elementos de Definition of Done y riesgos en adopción, y preguntas de gobierno en la FAQ con enlace a `/equipo/gobierno/`.

#### Scenario: Tests en rojo en la DoD
- **WHEN** se carga `/equipo/adopcion/`
- **THEN** la lista bajo «Definition of Done» contiene un elemento que menciona los tests en rojo antes de implementar

#### Scenario: Riesgos nuevos en adopción
- **WHEN** se carga `/equipo/adopcion/`
- **THEN** la tabla de riesgos contiene filas sobre «válido» frente a «correcto», el ajuste de tests por el agente y la actualización automática de skills

#### Scenario: Preguntas de gobierno en la FAQ
- **WHEN** se carga `/referencia/faq/`
- **THEN** existen las dos preguntas de gobierno como encabezados, y cada respuesta contiene un enlace a `/equipo/gobierno/`


### Requirement: Maquetación del manual como libro
`/manual/` SHALL presentarse como un libro con portada, infografía, capítulo «Cómo usar este manual», índice agrupado en partes y cabeceras numeradas: capítulos para Empieza, Guías, Con tu agente y En equipo, y anexos con letra para Referencia, Recursos y Cómo se hizo, en el orden del sidebar.

#### Scenario: Portada del manual
- **WHEN** se carga `/manual/`
- **THEN** la primera sección contiene el título «OpenSpec desde cero», el nombre del autor y la versión de OpenSpec de referencia del sitio

#### Scenario: Infografía tras la portada
- **WHEN** se carga `/manual/`
- **THEN** la sección inmediatamente posterior a la portada contiene la figura con nombre accesible «OpenSpec: desarrollo guiado por especificaciones con IA» y precede a la sección «Cómo usar este manual»

#### Scenario: Infografía en una página propia al imprimir
- **WHEN** se emula el medio de impresión en `/manual/` con tamaño A4
- **THEN** la sección de la infografía empieza en una página nueva, la siguiente sección empieza también en una página nueva y la altura de la infografía no supera el área imprimible de una página

#### Scenario: Capítulo de cómo usar el manual
- **WHEN** se carga `/manual/`
- **THEN** antes del primer capítulo de contenido hay una sección «Cómo usar este manual» con una tabla de ruta de lectura cuyas filas enlazan a capítulos existentes del propio manual

#### Scenario: Numeración de capítulos y anexos
- **WHEN** se carga `/manual/`
- **THEN** cada sección de Empieza, Guías, Con tu agente y En equipo lleva la etiqueta «Capítulo NN» con numeración consecutiva desde 01, y cada sección de Referencia, Recursos y Cómo se hizo lleva la etiqueta «Anexo X» con letras consecutivas desde A

#### Scenario: Índice agrupado en partes
- **WHEN** se carga `/manual/`
- **THEN** el índice agrupa las entradas bajo un encabezado por parte, en el orden de los grupos del sidebar, y cada entrada muestra su número o letra


## ADDED Requirements

### Requirement: Guía de migración de 1.x a 2.x
El sitio SHALL publicar en el grupo Guías una página de migración de OpenSpec 1.x a 2.x con frontmatter de guía completo, una tabla de equivalencias entre cada comando `/opsx:*` de 1.x y su skill en 2.x, y los comandos `openspec update --dry-run` y `openspec update` con variantes PowerShell y bash.

#### Scenario: Guía de migración publicada
- **WHEN** se carga la página de migración en el sitio construido
- **THEN** responde con contenido propio, aparece en el grupo Guías del sidebar y su cabecera de metadatos muestra una versión de OpenSpec 2.x

#### Scenario: Tabla de equivalencias completa
- **WHEN** se compara la tabla de equivalencias con la lista de comandos `/opsx:*` de la fixture de 1.x conservada para la migración
- **THEN** cada comando `/opsx:*` tiene una fila con su skill equivalente o la indicación «sin equivalente»
