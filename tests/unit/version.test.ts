import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { versionMismatches } from '../../src/lib/cli-reference';

const DOCS = 'src/content/docs';
const pinned = /OPENSPEC_VERSION: (\S+)/.exec(readFileSync('.github/workflows/ci.yml', 'utf8'))![1]!;
const pages = (readdirSync(DOCS, { recursive: true }) as string[])
	.filter((file) => /\.mdx?$/.test(file))
	.map((file) => ({ file, source: readFileSync(`${DOCS}/${file}`, 'utf8') }));

describe('versión de OpenSpec', () => {
	test('Scenario: Páginas y comandos con la versión de la CI', () => {
		expect(pages.length).toBeGreaterThan(20);
		expect(pages.flatMap(({ file, source }) => versionMismatches(source, pinned, file))).toEqual([]);
	});

	test('Scenario: Página con otra versión', () => {
		const source = '---\nopenspecVersion: "1.14.0"\n---\n\nnpm i -g @fission-ai/openspec@latest\nopenspec install 2.0.0\n';
		const issues = versionMismatches(source, '2.4.2', 'guias/x.mdx');
		expect(issues).toHaveLength(3);
		for (const issue of issues) expect(issue).toContain('guias/x.mdx');
		expect(issues[0]).toContain('1.14.0');
	});
});
