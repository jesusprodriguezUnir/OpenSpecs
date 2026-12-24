# Spec Delta

## MODIFIED Requirements

### Requirement: Validación de specs en CI
La CI SHALL ejecutar `openspec validate --all --strict --no-interactive` con OpenSpec fijado a la versión 2.4.2 y MUST fallar si alguna spec o change es inválido.

#### Scenario: Un PR con specs inválidas falla el job openspec
- **WHEN** un PR introduce una spec con un Requirement sin Scenario
- **THEN** el job `openspec` termina en rojo y el PR no pasa la puerta de calidad

#### Scenario: Versión de OpenSpec fijada
- **WHEN** se inspecciona el workflow de CI
- **THEN** OpenSpec se instala en la versión exacta 2.4.2, sin rangos ni `latest`

## ADDED Requirements

### Requirement: Ejemplos de OpenSpec ejecutables
La CI SHALL validar con la CLI fijada todo bloque de código de la web cuyo título sea una ruta de `openspec/` (`config.yaml`, specs principales y delta specs), y MUST fallar si la CLI lo rechaza o lo ignora, indicando la página y el ejemplo.

#### Scenario: Ejemplos publicados válidos
- **WHEN** se ejecuta la comprobación sobre las páginas actuales
- **THEN** termina con código 0 e indica cuántos ejemplos ha validado

#### Scenario: Regla de config.yaml ignorada por la CLI
- **WHEN** un ejemplo de `openspec/config.yaml` contiene una regla que la CLI descarta con un aviso
- **THEN** la comprobación falla e identifica la página

#### Scenario: Delta que omite escenarios vigentes
- **WHEN** un ejemplo `MODIFIED` omite un escenario de la spec principal mostrada en la misma página
- **THEN** la comprobación falla e identifica el ejemplo

#### Scenario: Ningún ejemplo encontrado
- **WHEN** la comprobación no encuentra ningún ejemplo
- **THEN** falla en lugar de dar un resultado correcto

#### Scenario: Comprobación de ejemplos en la CI
- **WHEN** se inspecciona el workflow de CI
- **THEN** el job que instala la CLI fijada ejecuta `npm run examples:check`

### Requirement: Versión de OpenSpec única
Todas las páginas con `openspecVersion` y todos los comandos de instalación con versión de la web SHALL usar la versión de OpenSpec fijada en la CI. Los tests MUST fallar e identificar la página que use otra.

#### Scenario: Páginas y comandos con la versión de la CI
- **WHEN** se comparan las páginas del sitio con la versión fijada en la CI
- **THEN** todas declaran e instalan esa versión

#### Scenario: Página con otra versión
- **WHEN** una página declara o instala una versión distinta de la fijada
- **THEN** la comprobación falla e identifica la página y la versión

### Requirement: Accesibilidad de todas las páginas publicadas
Ninguna página del mapa del sitio, ni las legales, SHALL tener violaciones de axe de impacto `serious` o `critical` en tema claro ni en tema oscuro. Tampoco `/manual/`. Ninguna SHALL provocar desplazamiento horizontal de la página con 360 px de ancho.

#### Scenario: Todas las páginas en tema claro
- **WHEN** axe analiza cada página publicada con el tema claro
- **THEN** no informa de violaciones `serious` ni `critical`

#### Scenario: Todas las páginas en tema oscuro
- **WHEN** axe analiza cada página publicada con el tema oscuro
- **THEN** no informa de violaciones `serious` ni `critical`

#### Scenario: Manual legible en tema oscuro
- **WHEN** axe analiza `/manual/` con el tema oscuro
- **THEN** no informa de violaciones `serious` ni `critical`

#### Scenario: Sin desplazamiento horizontal en móvil
- **WHEN** se carga cada página publicada con un viewport de 360 px
- **THEN** el ancho de desplazamiento del documento no supera el del viewport

#### Scenario: Casillas con nombre accesible
- **WHEN** se inspeccionan las listas de comprobación de `/equipo/adopcion/`
- **THEN** cada casilla tiene como nombre accesible el texto de su elemento
