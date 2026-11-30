import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { checkChatPage, checkCliPage, type CliFixture } from '../../src/lib/cli-reference';

const fixture = JSON.parse(readFileSync('tests/fixtures/openspec-cli-2.2.0.json', 'utf8')) as CliFixture;
const read = (path: string) => readFileSync(path, 'utf8');

const page = (body: string, version = fixture.version) =>
	`---\ntitle: "CLI"\nopenspecVersion: "${version}"\nlastReviewed: 2026-10-04\n---\n\n${body}\n`;

describe('contenido: referencia coherente con la CLI fijada', () => {
	test('Scenario: Comando inexistente en la referencia CLI', () => {
		const issues = checkCliPage(page('Despliega con `openspec deploy`.'), fixture);
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/"deploy"/);
	});

	test('Scenario: Flag inexistente en la referencia CLI', () => {
		const issues = checkCliPage(page('```bash\nopenspec archive reservas --force-all\n```'), fixture);
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/"--force-all".*"archive"/);
	});

	test('Scenario: Comando de chat inexistente', () => {
		const issues = checkChatPage(page('Usa `/openspec-deploy` para desplegar.'), fixture);
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/\/openspec-deploy/);
	});

	test('Scenario: Comando de chat retirado', () => {
		const issues = checkChatPage(page('Empieza con `/opsx:propose`.'), fixture);
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/retirado/);
		expect(issues[0]).toMatch(/\/openspec-propose/);
	});

	test('Scenario: Versión de la fixture distinta de la página', () => {
		const issues = checkCliPage(page('`openspec list`', '1.14.0'), fixture);
		expect(issues).toHaveLength(1);
		expect(issues[0]).toMatch(/1\.14\.0/);
		expect(issues[0]).toMatch(/2\.2\.0/);
	});

	test('chat skills and package scopes are not mistaken for commands', () => {
		const body = 'Usa `/openspec-propose` y `/openspec`; instala `@fission-ai/openspec@2.2.0` y edita `openspec/specs/`.';
		expect(checkChatPage(page(body), fixture)).toEqual([]);
	});

	test('valid usages pass: subcommands, positional args, global and subcommand flags', () => {
		const body = [
			'```bash',
			'openspec --version',
			'openspec validate --all --strict --no-interactive  # CI',
			'openspec change show reservas --json --deltas-only',
			'openspec config set telemetry.enabled false && openspec list --specs',
			'```',
			'Ruta `openspec/specs/` e instalación con `npm i -g @fission-ai/openspec@2.2.0`.',
		].join('\n');
		expect(checkCliPage(page(body), fixture)).toEqual([]);
	});

	test('the real reference pages match the fixture', () => {
		expect(checkCliPage(read('src/content/docs/referencia/cli.mdx'), fixture)).toEqual([]);
		expect(checkChatPage(read('src/content/docs/referencia/comandos-chat.mdx'), fixture)).toEqual([]);
	});
});
