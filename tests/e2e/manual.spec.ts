import { expect, test, type Page } from '@playwright/test';
import { executableScripts, scriptExtras, type ScriptRef } from './script-budget';
import { siteMapSlugs } from './site-map';
import { chatReference, undocumentedCommands } from './opsx-commands';

const SIDEBAR = '#starlight__sidebar';
const PDF = '/manual-openspec.pdf';

const scriptsOf = (page: Page): Promise<ScriptRef[]> =>
	page
		.$$eval('script', (nodes) =>
			nodes.map((n) => ({ src: n.getAttribute('src'), content: n.textContent ?? '', type: n.getAttribute('type') })),
		)
		.then(executableScripts);

async function sidebarPages(page: Page): Promise<{ href: string; label: string }[]> {
	await page.goto('/empieza/que-es/');
	const links = await page
		.locator(`${SIDEBAR} a[href^="/"]`)
		.evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href') ?? '', label: a.textContent?.trim() ?? '' })));
	return links.filter((l) => l.href !== PDF);
}

test.describe('contenido: manual', () => {
	test('Scenario: Manual con todas las páginas en orden del sidebar', async ({ page }) => {
		const expected = await sidebarPages(page);
		expect(expected.map((l) => l.href)).toEqual(siteMapSlugs);
		const response = await page.goto('/manual/');
		expect(response?.status()).toBe(200);
		const titles = await page.locator('[data-manual-section] > h2').allTextContents();
		expect(titles.map((t) => t.trim())).toEqual(expected.map((l) => l.label));
	});

	test('Scenario: Índice enlazado a cada sección', async ({ page }) => {
		await page.goto('/manual/');
		const sections = await page.locator('[data-manual-section]').evaluateAll((s) => s.map((e) => e.id));
		const hrefs = await page.locator('nav.toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
		expect(hrefs).toEqual(['#como-usar-este-manual', ...sections.map((id) => `#${id}`), '#colofon']);
		for (const id of sections) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
	});

	test('Scenario: Portada del manual', async ({ page }) => {
		await page.goto('/manual/');
		const first = page.locator('[data-manual] > section').first();
		await expect(first).toHaveAttribute('data-manual-cover', '');
		await expect(first.locator('h2')).toHaveText(/OpenSpec\s*desde cero/);
		await expect(first.locator('[data-manual-author]')).toHaveText('Jesús Pedro Rodríguez');
		await expect(first.locator('[data-manual-version]')).toContainText(/OpenSpec v\d+\.\d+\.\d+/);
	});

	test('Scenario: Infografía tras la portada', async ({ page }) => {
		await page.goto('/manual/');
		const order = await page
			.locator('[data-manual] > section')
			.evaluateAll((s) =>
				s.map((e) =>
					e.hasAttribute('data-manual-cover') ? 'cover' : e.hasAttribute('data-manual-infografia') ? 'infografia' : e.hasAttribute('data-manual-howto') ? 'howto' : e.id,
				),
			);
		expect(order.slice(0, 3)).toEqual(['cover', 'infografia', 'howto']);
		await expect(
			page.locator('[data-manual-infografia]').getByRole('figure', { name: 'OpenSpec: desarrollo guiado por especificaciones con IA' }),
		).toHaveCount(1);
	});

	test('Scenario: Infografía en una página propia al imprimir', async ({ page }) => {
		// A4 portrait at 96 dpi; the printable height is 297 mm minus the 16 + 18 mm page margins.
		const mm = 96 / 25.4;
		await page.setViewportSize({ width: Math.round(210 * mm), height: Math.round(297 * mm) });
		await page.emulateMedia({ media: 'print' });
		await page.goto('/manual/');
		const breaks = await page.locator('[data-manual-infografia]').evaluate((el) => {
			const own = getComputedStyle(el);
			const next = el.nextElementSibling ? getComputedStyle(el.nextElementSibling) : null;
			return { before: own.breakBefore, after: own.breakAfter, nextBefore: next?.breakBefore, height: el.getBoundingClientRect().height };
		});
		expect(breaks.before).toBe('page');
		expect(breaks.after).toBe('page');
		expect(breaks.nextBefore).toBe('page');
		expect(breaks.height).toBeLessThanOrEqual((297 - 16 - 18) * mm);
	});

	test('Scenario: Capítulo de cómo usar el manual', async ({ page }) => {
		await page.goto('/manual/');
		const order = await page
			.locator('[data-manual] > section')
			.evaluateAll((s) => s.map((e) => (e.hasAttribute('data-manual-howto') ? 'howto' : e.id || 'cover')));
		const howto = order.indexOf('howto');
		expect(howto).toBeGreaterThan(-1);
		const firstChapter = await page.locator('[data-manual-section]').first().getAttribute('id');
		expect(howto).toBeLessThan(order.indexOf(firstChapter!));
		const section = page.locator('[data-manual-howto]');
		await expect(section.locator('h2')).toHaveText('Cómo usar este manual');
		const links = await section.locator('table[data-manual-route] tbody a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
		expect(links.length).toBeGreaterThan(0);
		for (const href of links) await expect(page.locator(`[data-manual-section][id="${href.slice(1)}"]`)).toHaveCount(1);
	});

	test('Scenario: Índice agrupado en partes', async ({ page }) => {
		const groups = await page
			.goto('/empieza/que-es/')
			.then(() => page.locator(`${SIDEBAR} ul.top-level > li > details summary .group-label`).allTextContents());
		await page.goto('/manual/');
		const parts = page.locator('nav.toc [data-manual-part]');
		const titles = (await parts.locator('.part-title').allTextContents()).map((t) => t.trim());
		expect(titles).toEqual(groups.map((g) => g.trim()));
		const labels = await page.locator('[data-manual-section] [data-manual-label]').allTextContents();
		const numbers = (await parts.locator('li .num').allTextContents()).map((t) => t.trim());
		expect(numbers).toEqual(['00', ...labels.map((l) => l.trim().split(' ').at(-1))]);
		expect(labels[0].trim()).toBe('Capítulo 01');
		expect(labels.some((l) => l.trim() === 'Anexo A')).toBe(true);
	});

	test('Scenario: Manual fuera de buscadores y del sitemap', async ({ page, request }) => {
		await page.goto('/manual/');
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
		const index = await (await request.get('/sitemap-index.xml')).text();
		const loc = index.match(/<loc>([^<]+)<\/loc>/)?.[1];
		const sitemap = await (await request.get(new URL(loc!).pathname)).text();
		expect(sitemap).toContain('/empieza/que-es/</loc>');
		expect(sitemap).not.toContain('/manual/');
	});

	test('Scenario: Manual excluido de la búsqueda', async ({ page }) => {
		await page.goto('/manual/');
		await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
		await page.goto('/empieza/que-es/');
		await page.locator('site-search button[data-open-modal]').click();
		// «imprimible» only appears on the manual cover.
		await page.locator('site-search .pagefind-ui__search-input').fill('imprimible');
		await expect(page.locator('.pagefind-ui__message')).toBeVisible();
		await expect(page.locator('.pagefind-ui__result a[href*="/manual/"]')).toHaveCount(0);
		await page.locator('site-search .pagefind-ui__search-input').fill('OpenSpec');
		await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
		await expect(page.locator('.pagefind-ui__result a[href*="/manual/"]')).toHaveCount(0);
	});

	test('Scenario: Manual sin JavaScript propio', async ({ page }) => {
		// Allowed: any script that a regular content page already loads.
		const allowed: ScriptRef[] = [];
		for (const slug of siteMapSlugs) {
			await page.goto(slug);
			allowed.push(...(await scriptsOf(page)));
		}
		await page.goto('/manual/');
		expect(scriptExtras(await scriptsOf(page), allowed)).toEqual([]);
	});
});

test.describe('contenido: manual en PDF', () => {
	test('Scenario: PDF servido', async ({ request }) => {
		const response = await request.get(PDF);
		expect(response.status()).toBe(200);
		expect(response.headers()['content-type']).toContain('application/pdf');
		expect((await response.body()).subarray(0, 5).toString('latin1')).toBe('%PDF-');
	});

	test('Scenario: Enlace de descarga en la landing', async ({ page }) => {
		await page.goto('/');
		const link = page.locator(`.hero a[href="${PDF}"]`);
		await expect(link).toHaveCount(1);
		await expect(link).toHaveAttribute('download', '');
		await expect(link).toContainText('Manual en PDF');
		await expect(link).toContainText(/\d+,\d MB/);
		await expect(link).toBeVisible();
	});

	test('Scenario: Enlace de descarga en el sidebar', async ({ page }) => {
		await page.goto('/guias/flujo-opsx/');
		const group = page.locator(`${SIDEBAR} ul.top-level > li > details`, {
			has: page.locator('summary .group-label', { hasText: 'Recursos' }),
		});
		const link = group.locator(`a[href="${PDF}"]`);
		await expect(link).toHaveCount(1);
		await expect(link).toHaveAttribute('download', '');
		await expect(link).toContainText('Manual en PDF');
		await expect(link).toContainText(/\d+,\d MB/);
		await expect(page.locator(`${SIDEBAR} ul.top-level > li`)).toHaveCount(7);
	});
});

test.describe('contenido: colofón del manual', () => {
	test('Scenario: Colofón al final del manual', async ({ page }) => {
		await page.goto('/manual/');
		const last = page.locator('[data-manual] > section').last();
		await expect(last).toHaveAttribute('data-manual-colophon', '');
		await expect(last.locator('h2')).toHaveText('Colofón');
		const order = await page
			.locator('[data-manual] > section')
			.evaluateAll((s) => s.map((e) => (e.hasAttribute('data-manual-colophon') ? 'colofon' : e.hasAttribute('data-manual-section') ? 'section' : 'other')));
		expect(order.lastIndexOf('section')).toBe(order.length - 2);
	});

	test('Scenario: Ficha de edición coherente con la portada', async ({ page }) => {
		await page.goto('/manual/');
		const cover = (await page.locator('[data-manual-version]').textContent())?.trim() ?? '';
		const version = (await page.locator('[data-colophon-version]').textContent())?.trim() ?? '';
		const edition = (await page.locator('[data-colophon-edition]').textContent())?.trim() ?? '';
		expect(version).toMatch(/^OpenSpec v\d+\.\d+\.\d+$/);
		expect(cover).toBe(edition ? `${version} · ${edition}` : version);
	});

	test('Scenario: Edición en línea y fuentes', async ({ page }) => {
		await page.goto('/manual/');
		const site = await page.locator('[data-colophon-site]').getAttribute('href');
		expect(site).toMatch(/^https?:\/\/[^/]+\/$/);
		const external = await page
			.locator('[data-manual-colophon] .colophon-sources a')
			.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
		expect(external.filter((h) => h.startsWith('https://')).length).toBeGreaterThanOrEqual(3);
	});

	test('Scenario: Colofón sin numerar', async ({ page }) => {
		await page.goto('/manual/');
		await expect(page.locator('[data-manual-colophon] [data-manual-label]')).toHaveCount(0);
		await expect(page.locator('[data-manual-colophon]')).not.toContainText(/Capítulo|Anexo/);
		const numbered = await page
			.locator('nav.toc li')
			.evaluateAll((lis) =>
				lis.filter((li) => (li.querySelector('.num')?.textContent ?? '').trim() !== '').map((li) => li.querySelector('a')?.getAttribute('href')),
			);
		expect(numbered).not.toContain('#colofon');
	});
});

const MANUAL_INFOGRAPHIC = 'OpenSpec: desarrollo guiado por especificaciones con IA';

const manualInfographic = (page: Page) =>
	page.locator('[data-manual-infografia]').getByRole('figure', { name: MANUAL_INFOGRAPHIC });

async function manualInfographicText(page: Page): Promise<string> {
	await page.goto('/manual/');
	return (await manualInfographic(page).textContent()) ?? '';
}

test.describe('manual: infografía fiel a OpenSpec', () => {
	test('Scenario: Comandos /opsx del manual documentados', async ({ page }) => {
		const text = await manualInfographicText(page);
		expect(text).toMatch(/\/openspec-/);
		expect(undocumentedCommands(text, await chatReference(page))).toEqual([]);
	});

	test('Scenario: Comando inexistente en el manual detectado', async ({ page }) => {
		const text = await manualInfographicText(page);
		const reference = await chatReference(page);
		expect(reference.workflows).toContain('verify');
		expect(undocumentedCommands(`${text} /openspec-deploy`, reference)).toEqual(['deploy']);
	});

	test('Scenario: Comando del perfil ampliado marcado en el manual', async ({ page }) => {
		await page.goto('/manual/');
		const step = manualInfographic(page).locator('li', { has: page.locator('code', { hasText: '/openspec-verify-change' }) });
		await expect(step).toHaveCount(1);
		await expect(step).toContainText('perfil ampliado');
	});

	test('Scenario: Rutas y artefactos correctos en el manual', async ({ page }) => {
		const text = await manualInfographicText(page);
		for (const expected of ['openspec/specs/', 'openspec/changes/', 'proposal.md', 'specs/', 'design.md', 'tasks.md']) {
			expect(text).toContain(expected);
		}
	});

	test('Scenario: Manual sin referencias a un stack concreto', async ({ page }) => {
		const text = await manualInfographicText(page);
		expect(text).not.toContain('.NET');
		expect(text).not.toContain('Angular');
	});
});
