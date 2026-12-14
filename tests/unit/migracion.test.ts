import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { validateGuideFrontmatter } from '../../src/lib/content-rules';

const page = 'src/content/docs/guias/migracion-2x.mdx';
const source = readFileSync(page, 'utf8');

/** Comandos `/opsx:*` de 1.x que documenta la guía de flujo (fuente de la tabla). */
const legacyCommands = [
	'propose', 'explore', 'new', 'continue', 'ff', 'apply', 'verify', 'archive', 'bulk-archive', 'onboard', 'sync', 'update',
];

describe('guía de migración 1.x a 2.x', () => {
	test('Scenario: Guía de migración publicada', () => {
		const frontmatter = source.split('---')[1] ?? '';
		expect(frontmatter).toMatch(/openspecVersion: "2\.\d+\.\d+"/);
		expect(source).toMatch(/openspec update --dry-run/);
		expect(source).toMatch(/openspec update\r?\n/);
		expect(source).toMatch(/PowerShell/);
		expect(source).toMatch(/bash/);
	});

	test('Scenario: Tabla de equivalencias completa', () => {
		for (const name of legacyCommands) {
			const row = new RegExp(`^\\|[^\\n]*\`/opsx:${name}\`[^\\n]*\`/openspec-[a-z-]+\``, 'm');
			expect(source, `falta la fila de /opsx:${name}`).toMatch(row);
		}
	});

	test('la cabecera de metadatos pasa las reglas de guía', () => {
		const data = {
			title: 'Migrar de OpenSpec 1.x a 2.x',
			description: 'Pasa un proyecto de OpenSpec 1.x a 2.x: tabla de equivalencias de comandos, openspec update con dry-run y qué se borra y qué se conserva.',
			openspecVersion: '2.3.0',
			lastReviewed: new Date('2026-12-06'),
			level: 'intermedio',
			sidebar: { order: 6 },
		};
		expect(validateGuideFrontmatter('guias/migracion-2x', data)).toEqual([]);
	});
});
