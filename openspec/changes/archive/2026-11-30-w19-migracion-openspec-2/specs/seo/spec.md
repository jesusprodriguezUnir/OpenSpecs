## MODIFIED Requirements

### Requirement: JSON-LD BreadcrumbList
Cada página de contenido excepto la landing y la 404 SHALL incluir un JSON-LD `BreadcrumbList` con «Inicio», la sección y, si aplica, la página, con posiciones consecutivas desde 1 y URLs absolutas existentes. La miga de sección SHALL apuntar a la primera página de la sección según el orden de la navegación lateral, nunca a una ruta `/<seccion>/` inexistente.

#### Scenario: Migas de una guía
- **WHEN** se genera el `BreadcrumbList` de `/guias/formato-de-specs/`
- **THEN** tiene tres elementos en orden: "Inicio", la sección de guías y la página, con posiciones 1, 2 y 3, y la URL de la sección es la de la primera página de la sección según el orden de la navegación lateral

#### Scenario: Las URLs de las migas existen
- **WHEN** se solicitan las URLs de todas las migas de una página de cada sección
- **THEN** todas responden con estado 200

#### Scenario: Migas de una página de primer nivel
- **WHEN** se genera el `BreadcrumbList` de `/recursos/`
- **THEN** tiene dos elementos: "Inicio" y la página, con posiciones 1 y 2

#### Scenario: Sin migas en la landing y la 404
- **WHEN** se cargan `/` y una ruta inexistente
- **THEN** ninguna de las dos incluye JSON-LD de tipo `BreadcrumbList`

