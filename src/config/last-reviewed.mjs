// @ts-check
import { existsSync, readFileSync } from 'node:fs';

const DOCS_DIR = 'src/content/docs';

/**
 * `lastReviewed` (YYYY-MM-DD) of the page behind a sitemap URL. The sitemap integration runs outside
 * Astro's content layer, so the frontmatter is read from the source file.
 * @param {string} url
 * @returns {string | undefined}
 */
export function lastReviewedOf(url) {
	const id = new URL(url).pathname.replace(/^\/|\/$/g, '') || 'index';
	const file = [`${DOCS_DIR}/${id}.mdx`, `${DOCS_DIR}/${id}.md`].find((path) => existsSync(path));
	if (!file) return undefined;
	const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
	return /^lastReviewed:\s*["']?(\d{4}-\d{2}-\d{2})/m.exec(frontmatter)?.[1];
}
