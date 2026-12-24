# Spec Delta

## ADDED Requirements

### Requirement: Resúmenes con formato
The summaries on `/como-se-hizo/` SHALL render the inline code, bold and links of the proposal as HTML, and MUST escape any other HTML it contains.

#### Scenario: Código y negrita interpretados
- **WHEN** a summary contains inline code and bold Markdown
- **THEN** the page shows `<code>` and `<strong>` elements, without backticks or asterisks

#### Scenario: HTML del resumen escapado
- **WHEN** a summary contains an HTML tag
- **THEN** it is shown as text and creates no element
