import { spawnSync } from 'node:child_process';
import { describe, expect, test } from 'vitest';
import { checkExamples, collectExamples, readExamples } from '../../scripts/doc-examples.mjs';
import { extractFences, markedLines } from '../../src/lib/fences.mjs';

const hasCli = spawnSync('openspec', ['--version'], { shell: process.platform === 'win32' }).status === 0;
// These tests run the real CLI. CI always installs it; locally they are skipped when it is missing.
const withCli = test.skipIf(!hasCli && !process.env.CI);
const TIMEOUT = 60_000;

const block = (title: string, code: string, lang = 'md', meta = '') => `\`\`\`${lang} title="${title}"${meta}\n${code}\n\`\`\`\n`;

const SPEC = `# Reservas

## Purpose
Gestión de reservas de salas por parte de los usuarios registrados.

## Requirements

### Requirement: Crear reserva
El sistema SHALL permitir reservar una sala libre.

#### Scenario: Sala libre
- **WHEN** se reserva una sala libre
- **THEN** la reserva queda confirmada

#### Scenario: Sala ocupada
- **WHEN** se reserva una sala ocupada
- **THEN** se rechaza con \`RESERVA_DUPLICADA\``;

describe('ejemplos ejecutables', () => {
	withCli('Scenario: Ejemplos publicados válidos', () => {
		const examples = readExamples();
		expect(examples.length).toBeGreaterThan(5);
		expect(checkExamples(examples)).toEqual([]);
	}, TIMEOUT);

	withCli('Scenario: Regla de config.yaml ignorada por la CLI', () => {
		const source = block('openspec/config.yaml', 'schema: spec-driven\nrules:\n  proposal:\n    - Primera línea: enlace', 'yaml');
		const issues = checkExamples(collectExamples('guias/prueba.mdx', source));
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/guias\/prueba\.mdx/);
	}, TIMEOUT);

	withCli('Scenario: Delta que omite escenarios vigentes', () => {
		const delta = `## MODIFIED Requirements

### Requirement: Crear reserva
El sistema SHALL permitir reservar una sala libre.

#### Scenario: Sala libre
- **WHEN** se reserva una sala libre
- **THEN** la reserva queda confirmada`;
		const source =
			block('openspec/specs/reservas/spec.md', SPEC) + block('openspec/changes/limite/specs/reservas/spec.md', delta);
		const issues = checkExamples(collectExamples('guias/prueba.mdx', source));
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/change\/limite/);
		expect(issues[0]).toMatch(/Sala ocupada/);
	}, TIMEOUT);

	test('Scenario: Ningún ejemplo encontrado', () => {
		expect(checkExamples([])).toHaveLength(1);
	});
});

describe('bloques de código', () => {
	test('reads marked lines and ranges', () => {
		expect([...markedLines('title="a" del={4} ins={5,12-14}', 'ins')]).toEqual([5, 12, 13, 14]);
		expect(markedLines('title="a"', 'del').size).toBe(0);
	});

	test('drops the previous version shown in a MODIFIED example, but keeps REMOVED headings', () => {
		const modified = block('a', '## MODIFIED Requirements\nantes\ndespués', 'md', ' del={2}');
		expect(extractFences(modified)[0]!.code).toBe('## MODIFIED Requirements\ndespués\n');
		const removed = block('a', '## REMOVED Requirements\n### Requirement: X', 'md', ' del={2}');
		expect(extractFences(removed)[0]!.code).toContain('### Requirement: X');
	});
});
