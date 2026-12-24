// @ts-check
/**
 * Fenced code blocks of a Markdown/MDX source. Plain JavaScript without dependencies: it is shared by
 * scripts/doc-examples.mjs (which runs in CI without `npm ci`) and src/lib/llms.ts.
 */

const FENCE = /^```([^\s`]*)([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

/**
 * @typedef {{ lang: string; title: string | undefined; code: string }} Fence
 */

/**
 * Line numbers (1-based) of an Expressive Code marker such as `del={4}` or `ins={5,12-14}`.
 * @param {string} meta
 * @param {string} name
 * @returns {Set<number>}
 */
export function markedLines(meta, name) {
	const spec = new RegExp(`(?:^|\\s)${name}=\\{([\\d,\\s-]+)\\}`).exec(meta)?.[1] ?? '';
	const lines = new Set();
	for (const part of spec.split(',')) {
		const [from, to = from] = part.split('-').map((n) => Number.parseInt(n, 10));
		if (from && to) for (let n = from; n <= to; n++) lines.add(n);
	}
	return lines;
}

/**
 * Code as the reader would save it: lines marked as deleted only illustrate the previous version.
 * @param {string} code
 * @param {string} meta
 */
function withoutDeleted(code, meta) {
	const deleted = markedLines(meta, 'del');
	// REMOVED and RENAMED examples also mark lines as deleted, but those do belong to the file.
	if (deleted.size === 0 || /^## (?:REMOVED|RENAMED) /.test(code)) return code;
	return code
		.split('\n')
		.filter((_, i) => !deleted.has(i + 1))
		.join('\n');
}

/**
 * @param {string} lang
 * @param {string} meta
 * @param {string} code
 * @returns {Fence}
 */
function toFence(lang, meta, code) {
	return { lang, title: /(?:^|\s)title="([^"]*)"/.exec(meta)?.[1], code: withoutDeleted(code, meta) };
}

/**
 * @param {string} source
 * @returns {Fence[]}
 */
export function extractFences(source) {
	return [...source.replace(/\r\n/g, '\n').matchAll(FENCE)].map(([, lang, meta, code]) => toFence(lang, meta, code));
}

/**
 * Splits a source into prose and fenced blocks and maps each kind on its own.
 * @param {string} source
 * @param {{ prose: (text: string) => string; fence: (fence: Fence) => string }} map
 */
export function mapFences(source, { prose, fence }) {
	const text = source.replace(/\r\n/g, '\n');
	let out = '';
	let last = 0;
	for (const match of text.matchAll(FENCE)) {
		out += prose(text.slice(last, match.index)) + fence(toFence(match[1], match[2], match[3]));
		last = match.index + match[0].length;
	}
	return out + prose(text.slice(last));
}
