// CI gate: every Scenario in openspec/specs/ must have a test whose source contains "Scenario: <name>".
// Known gaps live in tests/escenarios-sin-test.json, a baseline that can only shrink (ratchet).
// Usage: node scripts/scenario-coverage.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

export const BASELINE_PATH = 'tests/escenarios-sin-test.json';
const SCENARIO_LINE = /^#### Scenario:\s*(.+?)\s*$/;

/** Scenarios of the current specs: one entry per `#### Scenario:` in openspec/specs/<capability>/spec.md. */
export function collectScenarios(specsDir) {
	const scenarios = [];
	for (const capability of readdirSync(specsDir, { withFileTypes: true })) {
		if (!capability.isDirectory()) continue;
		const file = join(specsDir, capability.name, 'spec.md');
		if (!existsSync(file)) continue;
		for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
			const match = SCENARIO_LINE.exec(line);
			if (match) scenarios.push({ capability: capability.name, name: match[1] });
		}
	}
	return scenarios;
}

/** Sources of the test files under the given roots (tests/**, src/**\/*.test.ts). */
export function collectTestSources(roots) {
	const sources = [];
	for (const root of roots) {
		if (!existsSync(root)) continue;
		for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
			if (!entry.isFile()) continue;
			const path = join(entry.parentPath ?? entry.path, entry.name);
			const rel = relative('.', path).split(sep).join('/');
			if (rel.includes('/fixtures/') || rel.includes('node_modules/')) continue;
			if (/\.(spec|test)\.(ts|tsx|mjs|js)$/.test(entry.name)) sources.push(readFileSync(path, 'utf8'));
		}
	}
	return sources;
}

/** Reads the baseline: { "<capability>": ["<scenario name>", …] }. */
export function readBaseline(path) {
	if (!existsSync(path)) return {};
	const data = JSON.parse(readFileSync(path, 'utf8'));
	if (typeof data !== 'object' || data === null || Array.isArray(data)) {
		throw new Error(`${path} debe ser un objeto { capacidad: [escenarios] }`);
	}
	for (const [capability, names] of Object.entries(data)) {
		if (!Array.isArray(names) || names.some((n) => typeof n !== 'string')) {
			throw new Error(`${path}: "${capability}" debe ser una lista de nombres de escenario`);
		}
	}
	return data;
}

/** Compares scenarios, tests and baseline. Pure function: no file system access. */
export function checkCoverage({ scenarios, testSources, baseline }) {
	const covered = (name) => testSources.some((source) => source.includes(`Scenario: ${name}`));
	const key = (capability, name) => `${capability}: ${name}`;
	const known = new Set(Object.entries(baseline).flatMap(([c, names]) => names.map((n) => key(c, n))));
	const existing = new Set(scenarios.map((s) => key(s.capability, s.name)));

	const missing = [];
	const fixed = [];
	for (const s of scenarios) {
		const k = key(s.capability, s.name);
		const isCovered = covered(s.name);
		if (!isCovered && !known.has(k)) missing.push(k);
		if (isCovered && known.has(k)) fixed.push(k);
	}
	const stale = [...known].filter((k) => !existing.has(k));

	const lines = [];
	if (missing.length) {
		lines.push('Escenarios sin test (añade un test con "Scenario: <nombre>" en el título):', ...missing.map((k) => `  - ${k}`));
	}
	if (fixed.length) {
		lines.push(`Escenarios ya cubiertos que siguen en ${BASELINE_PATH} (quítalos de la línea base):`, ...fixed.map((k) => `  - ${k}`));
	}
	if (stale.length) {
		lines.push(`Entradas de ${BASELINE_PATH} que no existen en openspec/specs/ (quítalas):`, ...stale.map((k) => `  - ${k}`));
	}
	const ok = lines.length === 0;
	const message = ok
		? `Cobertura de escenarios: ${scenarios.length - known.size} de ${scenarios.length} con test; ${known.size} en la línea base.`
		: lines.join('\n');
	return { ok, missing, fixed, stale, message };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
	try {
		const result = checkCoverage({
			scenarios: collectScenarios('openspec/specs'),
			testSources: collectTestSources(['tests', 'src']),
			baseline: readBaseline(BASELINE_PATH),
		});
		if (result.ok) console.log(result.message);
		else {
			console.error(result.message);
			process.exit(1);
		}
	} catch (error) {
		console.error(`scenario-coverage: ${error.message}`);
		process.exit(2);
	}
}
