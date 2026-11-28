import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { checkCoverage, collectScenarios, collectTestSources, readBaseline } from '../../scripts/scenario-coverage.mjs';

const scenarios = [
	{ capability: 'seo', name: 'Título por página' },
	{ capability: 'seo', name: 'Canonical absoluta' },
];
const testSources = ["test('Scenario: Título por página', () => {});", "test('Scenario: Canonical absoluta', () => {});"];

describe('calidad: cobertura de escenarios', () => {
	test('Scenario: Escenario vigente cubierto por un test', () => {
		const result = checkCoverage({ scenarios, testSources, baseline: {} });
		expect(result.ok).toBe(true);
		expect(result.message).toContain('2 de 2 con test');
	});

	test('Scenario: Escenario vigente sin test falla la cobertura', () => {
		const result = checkCoverage({ scenarios, testSources: testSources.slice(0, 1), baseline: {} });
		expect(result.ok).toBe(false);
		expect(result.missing).toEqual(['seo: Canonical absoluta']);
		expect(result.message).toContain('seo: Canonical absoluta');
	});

	test('Scenario: Escenario de la línea base ya cubierto falla la cobertura', () => {
		const result = checkCoverage({ scenarios, testSources, baseline: { seo: ['Canonical absoluta'] } });
		expect(result.ok).toBe(false);
		expect(result.fixed).toEqual(['seo: Canonical absoluta']);
		expect(result.message).toMatch(/quítalos de la línea base/);
	});

	test('Scenario: Entrada de la línea base inexistente falla la cobertura', () => {
		const result = checkCoverage({ scenarios, testSources, baseline: { seo: ['Escenario retirado'] } });
		expect(result.ok).toBe(false);
		expect(result.stale).toEqual(['seo: Escenario retirado']);
	});

	test('Scenario: Hueco conocido en la línea base no bloquea', () => {
		const result = checkCoverage({ scenarios, testSources: testSources.slice(0, 1), baseline: { seo: ['Canonical absoluta'] } });
		expect(result.ok).toBe(true);
		expect(result.message).toContain('1 en la línea base');
	});

	test('Scenario: Los changes sin archivar no se comprueban', () => {
		const root = mkdtempSync(join(tmpdir(), 'cobertura-'));
		const specs = join(root, 'openspec', 'specs');
		mkdirSync(join(specs, 'seo'), { recursive: true });
		writeFileSync(join(specs, 'seo', 'spec.md'), '### Requirement: R\n#### Scenario: Vigente\n- **WHEN** x\n- **THEN** y\n');
		const change = join(root, 'openspec', 'changes', 'w99-x', 'specs', 'seo');
		mkdirSync(change, { recursive: true });
		writeFileSync(join(change, 'spec.md'), '#### Scenario: Propuesto\n');
		expect(collectScenarios(specs)).toEqual([{ capability: 'seo', name: 'Vigente' }]);
	});

	test('helper ignora fixtures y lee solo ficheros de test', () => {
		const root = mkdtempSync(join(tmpdir(), 'tests-'));
		mkdirSync(join(root, 'fixtures'), { recursive: true });
		writeFileSync(join(root, 'a.spec.ts'), 'Scenario: A');
		writeFileSync(join(root, 'nota.md'), 'Scenario: B');
		writeFileSync(join(root, 'fixtures', 'c.test.ts'), 'Scenario: C');
		expect(collectTestSources([root])).toEqual(['Scenario: A']);
	});

	test('helper rechaza una línea base mal formada', () => {
		const file = join(mkdtempSync(join(tmpdir(), 'base-')), 'base.json');
		writeFileSync(file, '["no es un objeto"]');
		expect(() => readBaseline(file)).toThrow(/objeto/);
	});
});
