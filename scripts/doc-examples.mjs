// CI gate: runs the OpenSpec examples published on the site through the pinned CLI (w21).
// Convention: a fenced block whose title is a path under `openspec/` is a runnable example. Partial
// snippets carry no such title. Usage: npm run examples:check (needs `openspec` in the PATH).
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { extractFences } from '../src/lib/fences.mjs';

export const DOCS_DIR = 'src/content/docs';
const CONFIG = 'openspec/config.yaml';
const CHANGE = 'ejemplo';
const PROPOSAL = '# Proposal\n\n## Why\n\nTexto de relleno para que la propuesta del ejemplo supere la longitud mínima.\n\n## What Changes\n\n- Ejemplo.\n';
const TASKS = '# Tasks\n\n- [ ] 1.1 Ejemplo\n';
/** The CLI drops malformed rules or guidance with a warning and exit code 0. */
const WARNING = /ignoring|must be an array|invalid|unknown key/i;

/** Runnable examples of one page: `{ page, path, code }`. */
export function collectExamples(page, source) {
	return extractFences(source)
		.filter(({ title }) => title?.startsWith('openspec/'))
		.map(({ title, code }) => ({ page, path: title, code }));
}

/** Every `.md`/`.mdx` page under `dir` with its runnable examples. */
export function readExamples(dir = DOCS_DIR) {
	return readdirSync(dir, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
		.map((entry) => join(entry.parentPath, entry.name))
		.sort()
		.flatMap((file) => collectExamples(relative(dir, file).split(sep).join('/'), readFileSync(file, 'utf8')));
}

function createProject() {
	const root = mkdtempSync(join(tmpdir(), 'openspec-ejemplos-'));
	const project = join(root, 'project');
	mkdirSync(project);
	// Isolated home, so neither global skills nor the user's configuration take part.
	const env = {
		...process.env,
		HOME: root,
		USERPROFILE: root,
		APPDATA: root,
		XDG_CONFIG_HOME: root,
		OPENSPEC_TELEMETRY: '0',
		NO_COLOR: '1',
	};
	const run = (...args) => {
		const result = spawnSync('openspec', args, {
			cwd: project,
			env,
			encoding: 'utf8',
			shell: process.platform === 'win32',
		});
		if (result.error) throw new Error(`No se pudo ejecutar openspec: ${result.error.message}`);
		return { status: result.status, stderr: result.stderr, output: `${result.stdout}\n${result.stderr}` };
	};
	const write = (path, content) => {
		const target = join(project, path);
		mkdirSync(dirname(target), { recursive: true });
		writeFileSync(target, content);
	};
	const init = run('init', '--tools', 'none', '--scope', 'project', '--no-animation', '.');
	if (init.status !== 0) throw new Error(`openspec init falló:\n${init.output}`);
	return { run, write, dispose: () => rmSync(root, { recursive: true, force: true }) };
}

function withProject(callback) {
	const project = createProject();
	try {
		return callback(project);
	} finally {
		project.dispose();
	}
}

/** Lines of `text` that explain a problem, without the noise of a successful run. */
const lines = (text, pattern) =>
	[...new Set(text.split(/\r?\n/).filter((line) => pattern.test(line)))].map((line) => `    ${line.trim()}`).join('\n');

/** Issues of one `config.yaml`: invalid lifecycle block, or anything the CLI ignores. */
function checkConfig({ page, path, code }) {
	return withProject(({ run, write }) => {
		// A block that documents a single key is completed with the default schema.
		write(CONFIG, /^schema:/m.test(code) ? code : `schema: spec-driven\n\n${code}`);
		run('new', 'change', CHANGE);
		const found = [];
		const lifecycle = run('lifecycle', 'actions');
		if (lifecycle.status !== 0) found.push(lines(lifecycle.output, /^error/i));
		for (const step of ['proposal', 'specs', 'design', 'tasks', 'apply', 'archive']) {
			const { stderr } = run('instructions', step, '--change', CHANGE);
			const warnings = lines(stderr, WARNING);
			if (warnings) found.push(warnings);
		}
		return found.length > 0 ? [`${page}: el ejemplo de ${path} no es válido\n${[...new Set(found)].join('\n')}`] : [];
	});
}

/** Issues of the specs and changes shown on one page, validated together as one project. */
function checkSpecs(page, examples) {
	return withProject(({ run, write }) => {
		const changes = new Set();
		for (const { path, code } of examples) {
			write(path, code);
			const change = /^openspec\/changes\/([^/]+)\//.exec(path)?.[1];
			if (change) changes.add(change);
		}
		for (const change of changes) {
			write(`openspec/changes/${change}/proposal.md`, PROPOSAL);
			write(`openspec/changes/${change}/tasks.md`, TASKS);
		}
		const { status, output } = run('validate', '--all', '--strict', '--no-interactive');
		return status === 0 ? [] : [`${page}: hay ejemplos de specs que no validan\n${lines(output, /✗|\[ERROR\]/)}`];
	});
}

/** Validates the examples with the real CLI and returns one issue per broken page or block. */
export function checkExamples(examples) {
	if (examples.length === 0) return ['No se ha encontrado ningún ejemplo de OpenSpec en la web.'];
	const issues = [];
	const specsByPage = new Map();
	for (const example of examples) {
		if (example.path === CONFIG) issues.push(...checkConfig(example));
		else specsByPage.set(example.page, [...(specsByPage.get(example.page) ?? []), example]);
	}
	for (const [page, list] of specsByPage) issues.push(...checkSpecs(page, list));
	return issues;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const examples = readExamples();
	const issues = checkExamples(examples);
	if (issues.length > 0) {
		console.error(issues.join('\n\n'));
		process.exit(1);
	}
	console.log(`Ejemplos de OpenSpec: ${examples.length} validados con la CLI.`);
}
