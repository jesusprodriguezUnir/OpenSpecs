import { describe, expect, test } from 'vitest';
import { buildLlmsFull, buildLlmsIndex, toPlainMarkdown, type LlmsPage } from '../../src/lib/llms';

const SITE = 'https://example.org/';
const info = { site: SITE, name: 'Sitio', summary: 'Resumen.' };
const page = (body: string, id = 'guias/x'): LlmsPage => ({ id, title: 'Título', description: 'Desc.', group: 'Guías', body });

describe('exportación para agentes', () => {
	test('converts tabs, asides, directives and internal links', () => {
		const markdown = toPlainMarkdown(
			page(`import { Aside } from '@astrojs/starlight/components';

<Aside type="caution" title="Ojo">
Lee [esto](/guias/y/).
</Aside>

<Tabs syncKey="shell">
  <TabItem label="bash">
\`\`\`bash
openspec list
\`\`\`
  </TabItem>
</Tabs>

:::caution[Cuidado]
Texto.
:::
`),
			SITE,
		);
		expect(markdown).toContain('> **Ojo**\n>\n> Lee [esto](https://example.org/guias/y/).');
		expect(markdown).toContain('**bash**');
		expect(markdown).toContain('```bash\nopenspec list\n```');
		expect(markdown).toContain('> **Cuidado**\n>\n> Texto.');
		expect(markdown).not.toMatch(/import |<Tab|<Aside|:::/);
	});

	test('keeps JSX-looking text inside code', () => {
		expect(toPlainMarkdown(page('Usa `<Aside>`.\n\n```astro\n<Tabs>\n```'), SITE)).toContain('<Tabs>');
	});

	test('Scenario: Componente sin conversión', () => {
		expect(() => toPlainMarkdown(page('<Mapa />'), SITE)).toThrow(/guias\/x.*<Mapa>/);
		expect(toPlainMarkdown(page('<Mapa />'), SITE, { Mapa: '- a' })).toBe('- a');
	});

	test('groups the index and links every page', () => {
		const pages = [page('a', 'guias/a'), page('b', 'guias/b')];
		const index = buildLlmsIndex(pages, info);
		expect(index.match(/^## Guías$/gm)).toHaveLength(1);
		expect(index).toContain('- [Título](https://example.org/guias/b/): Desc.');
		expect(buildLlmsFull(pages, info)).toContain('Fuente: https://example.org/guias/a/');
	});
});
