# Spec Delta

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
- **WHEN** la fixture corresponde a la versión 2.3.0 y `/referencia/cli/` declara `openspecVersion: "1.14.0"`
- **THEN** la comprobación falla e indica ambas versiones

#### Scenario: Comandos principales documentados
- **WHEN** se carga `/referencia/cli/`
- **THEN** cada comando de primer nivel de la fixture, salvo `help`, aparece en la página

### Requirement: Página Skills complementarias
La página `/agentes/skills/` SHALL incluir:
- una tabla de mapeo con las columnas Fase, Skill y Veredicto, donde cada valor de Veredicto es uno de «Adoptar», «Probar», «Inspirarse», «Opcional» o «No usar»;
- un aviso destacado (componente Aside) cuyo texto mencione "cadena de suministro";
- la fecha en que se contrastó el catálogo de skills.

La página SHALL NOT recomendar el uso de comandos que solapen con `/openspec-propose` o con `tasks.md` sin marcarlos como «No usar».

#### Scenario: Tabla de mapeo con veredicto
- **WHEN** se carga `/agentes/skills/`
- **THEN** existe una tabla con las columnas Fase, Skill y Veredicto, y cada celda de Veredicto contiene uno de los valores permitidos

#### Scenario: Valor de veredicto no permitido
- **WHEN** una fila de la tabla de mapeo tiene un veredicto fuera de la lista permitida
- **THEN** el test de contenido falla e indica la skill y el valor recibido

#### Scenario: Aviso de cadena de suministro
- **WHEN** se carga `/agentes/skills/`
- **THEN** la página contiene un aviso destacado que incluye el texto "cadena de suministro"

#### Scenario: Skills solapadas marcadas como No usar
- **WHEN** se carga `/agentes/skills/`
- **THEN** las filas de `to-spec` y `to-tickets` tienen el veredicto «No usar»

## ADDED Requirements

### Requirement: Instalación sin Node y alcance de skills documentados
La página `/empieza/instalacion/` SHALL documentar la instalación directa sin Node.js mediante los scripts oficiales (`install.ps1` en PowerShell e `install.sh` en bash) en pestañas sincronizadas, y SHALL explicar el parámetro `--scope` con sus variantes `global` y `project`.

#### Scenario: Instalación binaria con variantes PowerShell y bash
- **WHEN** se carga `/empieza/instalacion/`
- **THEN** la página muestra los comandos de instalación con `install.ps1` en la pestaña "PowerShell" e `install.sh` en la pestaña "bash"

#### Scenario: Alcance global y de proyecto documentados en instalación
- **WHEN** se carga `/empieza/instalacion/`
- **THEN** la página documenta `--scope` indicando explícitamente los valores `global` y `project`

### Requirement: Lifecycle Actions documentadas en configuración
La página `/guias/configuracion/` SHALL incluir una sección dedicada a Lifecycle Actions que muestre la clave `lifecycle` en `openspec/config.yaml`, los modos `auto` y `suggest`, y el comando `openspec lifecycle`.

#### Scenario: Sección de Lifecycle Actions en configuración
- **WHEN** se carga `/guias/configuracion/`
- **THEN** existe un encabezado sobre Lifecycle Actions seguido de un ejemplo YAML con la clave `lifecycle` y la explicación de los modos `auto` y `suggest`

#### Scenario: Comando openspec lifecycle documentado en configuración
- **WHEN** se carga `/guias/configuracion/`
- **THEN** la sección de Lifecycle Actions incluye el comando `openspec lifecycle`

### Requirement: Términos de OpenSpec 2.x en el glosario
`/referencia/glosario/` SHALL incluir los términos «Workset» y «Lifecycle action», cada uno con ancla estable según la regla de «Anclas estables en el glosario».

#### Scenario: Anclas de workset y lifecycle action en el glosario
- **WHEN** se carga `/referencia/glosario/`
- **THEN** existen encabezados con los `id` `workset` y `lifecycle-action`
