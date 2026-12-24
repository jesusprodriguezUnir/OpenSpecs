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
- **WHEN** la fixture corresponde a la versión 2.4.2 y `/referencia/cli/` declara `openspecVersion: "1.14.0"`
- **THEN** la comprobación falla e indica ambas versiones

#### Scenario: Comandos principales documentados
- **WHEN** se carga `/referencia/cli/`
- **THEN** cada comando de primer nivel de la fixture, salvo `help`, aparece en la página

## ADDED Requirements

### Requirement: Operación RENAMED documentada
La página `/guias/formato-de-specs/` SHALL explicar las cuatro operaciones de una delta spec (ADDED, MODIFIED, REMOVED y RENAMED), cada una con su ejemplo.

#### Scenario: Cuatro operaciones con ejemplo
- **WHEN** se carga `/guias/formato-de-specs/`
- **THEN** hay un encabezado por cada operación y cada uno va seguido de un bloque de código

### Requirement: Refactor válido mientras está activo
La receta de refactor de `/guias/recetas/` SHALL declarar `skip_specs: true` en el `.openspec.yaml` del change, de modo que la validación estricta pase antes de archivarlo.

#### Scenario: Receta de refactor con skip_specs
- **WHEN** se carga `/guias/recetas/`
- **THEN** la receta de refactor muestra un `.openspec.yaml` con `skip_specs: true`

### Requirement: Exportación para agentes
El sitio construido SHALL publicar `/llms.txt`, con el nombre del sitio, un resumen y un enlace absoluto con descripción por cada página del sidebar, y `/llms-full.txt`, con el contenido de esas páginas en Markdown y en el orden del sidebar. Ninguno SHALL contener sintaxis de componentes ni importaciones.

#### Scenario: Índice para agentes
- **WHEN** se solicita `/llms.txt`
- **THEN** la respuesta es HTTP 200 en texto plano y contiene un enlace absoluto por cada página enlazada en el sidebar

#### Scenario: Contenido completo para agentes
- **WHEN** se solicita `/llms-full.txt`
- **THEN** contiene el título de cada página en el orden del sidebar y conserva sus bloques de código

#### Scenario: Sin sintaxis de componentes
- **WHEN** se inspecciona `/llms-full.txt` fuera de los bloques de código
- **THEN** no contiene etiquetas de componentes ni líneas `import`

#### Scenario: Componente sin conversión
- **WHEN** una página usa un componente que la exportación no sabe convertir
- **THEN** la generación falla e identifica el componente
