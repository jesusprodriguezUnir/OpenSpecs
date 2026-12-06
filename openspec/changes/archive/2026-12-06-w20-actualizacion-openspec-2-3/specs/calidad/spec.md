# Spec Delta

## MODIFIED Requirements

### Requirement: Validación de specs en CI
La CI SHALL ejecutar `openspec validate --all --strict --no-interactive` con OpenSpec fijado a la versión 2.3.0 y MUST fallar si alguna spec o change es inválido.

#### Scenario: Un PR con specs inválidas falla el job openspec
- **WHEN** un PR introduce una spec con un Requirement sin Scenario
- **THEN** el job `openspec` termina en rojo y el PR no pasa la puerta de calidad

#### Scenario: Versión de OpenSpec fijada
- **WHEN** se inspecciona el workflow de CI
- **THEN** OpenSpec se instala en la versión exacta 2.3.0, sin rangos ni `latest`
