import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { expectNoSevereViolations } from './axe';
import { siteMapSlugs } from './site-map';

const REPO_URL = 'https://github.com/jesusprodriguezUnir/OpenSpecs';
const published = ['/', ...siteMapSlugs, '/legal/privacidad/'];

/** Expressive Code makes scrollable blocks focusable shortly after load; wait for it as a reader would. */
const scrollableCodeReady = (page: Page) =>
	page.waitForFunction(() =>
		[...document.querySelectorAll('.expressive-code pre')].every(
			(pre) => pre.scrollWidth <= pre.clientWidth || pre.hasAttribute('tabindex'),
		),
	);

test.describe('calidad: accesibilidad de todas las páginas', () => {
	for (const [scenario, theme] of [
		['Scenario: Todas las páginas en tema claro', 'light'],
		['Scenario: Todas las páginas en tema oscuro', 'dark'],
	] as const) {
		test(scenario, async ({ page }) => {
			test.setTimeout(180_000);
			await page.emulateMedia({ colorScheme: theme });
			for (const path of published) {
				await test.step(path, async () => {
					await page.goto(path, { waitUntil: 'networkidle' });
					await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
					await scrollableCodeReady(page);
					await expectNoSevereViolations(page);
				});
			}
		});
	}

	test('Scenario: Manual legible en tema oscuro', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'dark' });
		await page.goto('/manual/');
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
		await scrollableCodeReady(page);
		await expectNoSevereViolations(page);
	});

	test('Scenario: Sin desplazamiento horizontal en móvil', async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 740 });
		for (const path of [...published, '/manual/']) {
			await page.goto(path);
			const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
			expect(overflow, path).toBeLessThanOrEqual(0);
		}
	});

	test('Scenario: Casillas con nombre accesible', async ({ page }) => {
		await page.goto('/equipo/adopcion/');
		const boxes = page.getByRole('main').getByRole('checkbox');
		expect(await boxes.count()).toBeGreaterThan(20);
		await expect(page.getByRole('checkbox', { name: 'Telemetría desactivada.' })).toHaveCount(1);
		for (const box of await boxes.all()) await expect(box).toHaveAccessibleName(/\S{3,}/);
	});
});

test.describe('contenido: guías corregidas', () => {
	test('Scenario: Cuatro operaciones con ejemplo', async ({ page }) => {
		await page.goto('/guias/formato-de-specs/');
		for (const name of ['ADDED', 'MODIFIED', 'REMOVED', 'RENAMED']) {
			const heading = page.locator('.sl-heading-wrapper.level-h3', { hasText: name });
			await expect(heading, name).toHaveCount(1);
			await expect(heading.locator('xpath=following-sibling::div[contains(@class,"expressive-code")][1]')).toContainText(
				`## ${name} Requirements`,
			);
		}
	});

	test('Scenario: Receta de refactor con skip_specs', async ({ page }) => {
		await page.goto('/guias/recetas/');
		const block = page.locator('.expressive-code', { hasText: '.openspec.yaml' });
		await expect(block).toContainText('skip_specs: true');
	});
});

test.describe('contenido: exportación para agentes', () => {
	test('Scenario: Índice para agentes', async ({ request, baseURL }) => {
		const response = await request.get('/llms.txt');
		expect(response.status()).toBe(200);
		expect(response.headers()['content-type']).toContain('text/plain');
		const text = await response.text();
		for (const slug of siteMapSlugs) expect(text, `${slug} (${baseURL})`).toContain(`](https://example.org${slug})`);
	});

	test('Scenario: Contenido completo para agentes', async ({ request }) => {
		const text = await (await request.get('/llms-full.txt')).text();
		const positions = siteMapSlugs.map((slug) => text.indexOf(`\nFuente: https://example.org${slug}\n`));
		expect(positions.every((p) => p > 0)).toBe(true);
		expect(positions).toEqual([...positions].sort((a, b) => a - b));
		expect(text).toContain('```bash\nnpm install -g @fission-ai/openspec@');
	});

	test('Scenario: Sin sintaxis de componentes', async ({ request }) => {
		const text = await (await request.get('/llms-full.txt')).text();
		const prose = text.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
		expect(prose).not.toMatch(/^import /m);
		expect(prose).not.toMatch(/<\/?[A-Z]/);
		expect(prose).not.toMatch(/^:::/m);
	});
});

test.describe('seo: títulos, sitemap y autoría', () => {
	test('Scenario: Portada sin nombre repetido', async ({ page }) => {
		await page.goto('/');
		const title = await page.title();
		expect(title.match(/OpenSpec desde cero/g)).toHaveLength(1);
		expect(title.length).toBeGreaterThan(30);
	});

	test('Scenario: Título para buscadores', async ({ page }) => {
		await page.goto('/referencia/faq/');
		await expect(page).toHaveTitle('Preguntas frecuentes sobre OpenSpec | OpenSpec desde cero');
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Preguntas frecuentes sobre OpenSpec');
		await expect(page.locator('h1')).toHaveText('FAQ');
	});

	test('Scenario: Títulos únicos', async ({ request }) => {
		const titles = await Promise.all(
			published.map(async (path) => /<title>([^<]*)<\/title>/.exec(await (await request.get(path)).text())?.[1]),
		);
		expect(titles.every(Boolean)).toBe(true);
		expect(new Set(titles).size).toBe(published.length);
	});

	const sitemapEntry = async (get: () => Promise<string>, path: string) =>
		(await get()).split('<url>').find((entry) => entry.includes(`https://example.org${path}</loc>`));

	test('Scenario: Fecha de revisión en el sitemap', async ({ request }) => {
		const reviewed = /^lastReviewed: (\S+)/m.exec(readFileSync('src/content/docs/guias/recetas.mdx', 'utf8'))![1];
		const entry = await sitemapEntry(async () => (await request.get('/sitemap-0.xml')).text(), '/guias/recetas/');
		expect(entry).toContain(`<lastmod>${reviewed}`);
	});

	test('Scenario: Página sin fecha de revisión en el sitemap', async ({ request }) => {
		const entry = await sitemapEntry(async () => (await request.get('/sitemap-0.xml')).text(), '/recursos/');
		expect(entry).toBeDefined();
		expect(entry).not.toContain('<lastmod>');
	});

	test('Scenario: TechArticle con autor e imagen', async ({ page }) => {
		await page.goto('/guias/recetas/');
		const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
		const article = blocks.map((b) => JSON.parse(b)).find((b) => b['@type'] === 'TechArticle');
		expect(article.author).toEqual({ '@type': 'Person', name: expect.stringMatching(/\S/) });
		await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', article.image);
	});
});

test.describe('navegacion: enlaces al repositorio', () => {
	test('Scenario: Enlace de edición en una guía', async ({ page }) => {
		await page.goto('/guias/recetas/');
		await expect(page.getByRole('link', { name: 'Edita esta página' })).toHaveAttribute(
			'href',
			`${REPO_URL}/edit/main/src/content/docs/guias/recetas.mdx`,
		);
	});

	test('Scenario: Repositorio en la cabecera', async ({ page }) => {
		await page.goto('/guias/recetas/');
		await expect(page.locator('header').getByRole('link', { name: 'Repositorio en GitHub' })).toHaveAttribute('href', REPO_URL);
	});

	test('Scenario: Páginas sin enlace de edición', async ({ page }) => {
		for (const path of ['/', '/legal/privacidad/', '/ruta-inexistente/']) {
			await page.goto(path);
			await expect(page.locator(`a[href^="${REPO_URL}/edit/"]`), path).toHaveCount(0);
		}
	});
});
