import { expect, test } from '@playwright/test';

const SIDEBAR = '#starlight__sidebar';
const GUIAS = [
	'/guias/formato-de-specs/',
	'/guias/flujo-opsx/',
	'/guias/recetas/',
	'/guias/brownfield/',
	'/guias/configuracion/',
	'/guias/migracion-2x/',
];
// La guía de migración es lateral: su siguiente paso es Claude Code, como el de Configuración.
const NEXT_STEP = [...GUIAS.slice(1, 5), '/agentes/claude-code/', '/agentes/claude-code/'];

// Link inside the "Siguiente paso" section, skipping Starlight's heading anchor.
const nextStepLink = (page: import('@playwright/test').Page) =>
	page.locator(
		'xpath=//main//h2[@id="siguiente-paso"]/following::a[not(contains(@class,"sl-anchor-link"))][1]',
	);

const expectShellTabs = async (page: import('@playwright/test').Page, slug: string) => {
	await page.goto(slug);
	const group = page.locator('starlight-tabs').first();
	await expect(group.getByRole('tab', { name: 'PowerShell' })).toHaveCount(1);
	await expect(group.getByRole('tab', { name: 'bash' })).toHaveCount(1);
};

test.describe('guias', () => {
	test('Scenario: Guías sin marcadores de preparación', async ({ page }) => {
		for (const slug of GUIAS) {
			await page.goto(slug);
			await expect(page.locator('main'), slug).not.toContainText('Página en preparación');
		}
	});

	test('Scenario: Orden de las páginas de Guías', async ({ page }) => {
		await page.goto('/guias/formato-de-specs/');
		const links = page
			.locator(`${SIDEBAR} ul.top-level > li > details`)
			.filter({ has: page.locator('summary .group-label', { hasText: /^Guías$/ }) })
			.locator('a');
		await expect(links).toHaveCount(GUIAS.length);
		const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
		expect(hrefs).toEqual(GUIAS);
	});

	test('Scenario: Cadena de Siguiente paso en Guías', async ({ page }) => {
		for (const [i, slug] of GUIAS.entries()) {
			await page.goto(slug);
			await expect(nextStepLink(page), slug).toHaveAttribute('href', NEXT_STEP[i]);
		}
	});

	test('Scenario: Configuración enlaza a Claude Code', async ({ page }) => {
		await page.goto('/guias/configuracion/');
		await expect(nextStepLink(page)).toHaveAttribute('href', '/agentes/claude-code/');
		const response = await page.request.get('/agentes/claude-code/');
		expect(response.status()).toBe(200);
	});

	test('Scenario: Bloque con líneas insertadas', async ({ page }) => {
		await page.goto('/guias/formato-de-specs/');
		expect(await page.locator('main .ec-line.ins').count()).toBeGreaterThan(0);
	});

	test('Scenario: Bloque con líneas eliminadas', async ({ page }) => {
		await page.goto('/guias/formato-de-specs/');
		expect(await page.locator('main .ec-line.del').count()).toBeGreaterThan(0);
	});

	test('Scenario: Pestañas de shell en recetas', async ({ page }) => {
		await expectShellTabs(page, '/guias/recetas/');
	});

	test('Scenario: Comandos de ciclo de vida del worktree', async ({ page }) => {
		await page.goto('/guias/recetas/');
		const tabs = page.locator(
			'xpath=//main//h2[@id="receta-4-cambios-en-paralelo"]/following::starlight-tabs[following::h2[@id="receta-5-refactor-sin-cambio-de-comportamiento"]][1]',
		);
		await expect(tabs).toHaveCount(1);

		for (const shell of ['PowerShell', 'bash'] as const) {
			const tab = tabs.getByRole('tab', { name: shell });
			await expect(tab).toHaveCount(1);
			await tab.click();
			const panel = tabs.getByRole('tabpanel', { name: shell });
			await expect(panel).toBeVisible();
			await expect(panel).toContainText('git worktree add');
			await expect(panel).toContainText('git worktree remove');
		}
	});

	test('Scenario: Aviso de conflicto al archivar', async ({ page }) => {
		await page.goto('/guias/recetas/');
		const caution = page.locator(
			'xpath=//main//h2[@id="receta-4-cambios-en-paralelo"]/following::aside[following::h2[@id="receta-5-refactor-sin-cambio-de-comportamiento"]][1]',
		);
		await expect(caution).toHaveCount(1);
		await expect(caution).toContainText('openspec/specs/');
		await expect(caution).toContainText(/conflicto/i);
		await expect(caution).toContainText(/archivar/i);
	});

	test('Scenario: Pestañas de shell en configuración', async ({ page }) => {
		await expectShellTabs(page, '/guias/configuracion/');
	});

	test('Scenario: Tabla de revisión por punto de control', async ({ page }) => {
		await page.goto('/guias/flujo-opsx/');
		const heading = page.locator('main h2', { hasText: 'Qué revisar en cada punto de control' });
		await expect(heading).toHaveCount(1);
		const table = page.locator(
			'xpath=//main//h2[normalize-space()="Qué revisar en cada punto de control"]/following::table[1]',
		);
		const headers = (await table.locator('thead th').allTextContents()).map((t) => t.trim());
		expect(headers).toEqual(['Momento', 'Revisor', 'Foco']);
		expect(await table.locator('tbody tr').count()).toBeGreaterThan(0);
	});

	test('Scenario: Sección de Lifecycle Actions en configuración', async ({ page }) => {
		await page.goto('/guias/configuracion/');
		const heading = page.locator('main h2', { hasText: /Lifecycle Actions/i });
		await expect(heading).toHaveCount(1);
		const main = page.locator('main');
		await expect(main).toContainText('lifecycle:');
		await expect(main).toContainText('auto');
		await expect(main).toContainText('suggest');
	});

	test('Scenario: Comando openspec lifecycle documentado en configuración', async ({ page }) => {
		await page.goto('/guias/configuracion/');
		await expect(page.locator('main')).toContainText('openspec lifecycle');
	});
});
