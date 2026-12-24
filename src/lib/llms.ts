/**
 * Markdown export for agents: /llms.txt (index) and /llms-full.txt (every sidebar page). MDX is
 * converted here, so a component without a conversion fails the build instead of leaking JSX.
 */
import { mapFences } from './fences.mjs';

export type LlmsPage = {
	id: string;
	title: string;
	description?: string;
	/** Sidebar group. */
	group: string;
	/** Raw Markdown or MDX body. */
	body: string;
};

/** Markdown that replaces a self-closing component, by component name (e.g. `ResourceList`). */
export type Replacements = Readonly<Record<string, string>>;

const quote = (text: string): string =>
	text
		.trim()
		.split('\n')
		.map((line) => `> ${line}`.trimEnd())
		.join('\n');

const callout = (title: string | undefined, content: string): string =>
	`\n${quote(title ? `**${title}**\n\n${content.trim()}` : content)}\n`;

/** Prose outside code blocks: components become plain Markdown. */
function convertProse(text: string, site: string, replacements: Replacements): string {
	return text
		.replace(/^import\s.+$\n?/gm, '')
		.replace(/<Aside\b([^>]*)>([\s\S]*?)<\/Aside>/g, (_match, attrs: string, content: string) =>
			callout(/title="([^"]*)"/.exec(attrs)?.[1], content),
		)
		.replace(/^:::[a-z]+(?:\[([^\]]*)\])?\n([\s\S]*?)^:::$/gm, (_match, title: string | undefined, content: string) =>
			callout(title, content),
		)
		.replace(/<\/?(?:Tabs|Checklist)\b[^>]*>|<\/TabItem>/g, '')
		.replace(/<TabItem label="([^"]*)">/g, '\n**$1**\n')
		.replace(/<([A-Z]\w*)\s*\/>/g, (match, name: string) => replacements[name] ?? match)
		.replace(/\]\((\/[^)\s]*)\)/g, (_match, path: string) => `](${new URL(path, site).href})`)
		.replace(/^[ \t]+$/gm, '');
}

/** Name of the first JSX component left outside code, if any. */
function leftoverComponent(markdown: string): string | undefined {
	const prose = mapFences(markdown, { prose: (text) => text, fence: () => '' }).replace(/`[^`\n]*`/g, '');
	return /<\/?([A-Z]\w*)/.exec(prose)?.[1];
}

/** Plain Markdown of one page body, with absolute links and code blocks kept as they are. */
export function toPlainMarkdown(page: LlmsPage, site: string, replacements: Replacements = {}): string {
	const markdown = mapFences(page.body, {
		prose: (text) => convertProse(text, site, replacements),
		fence: ({ lang, title, code }) => `${title?.includes('/') ? `\`${title}\`:\n\n` : ''}\`\`\`${lang}\n${code}\`\`\``,
	});
	const component = leftoverComponent(markdown);
	if (component) {
		throw new Error(`[llms] La página "${page.id}" usa el componente <${component}>, que la exportación no sabe convertir`);
	}
	return markdown.replace(/\n{3,}/g, '\n\n').trim();
}

const pageUrl = (id: string, site: string): string => new URL(`/${id}/`, site).href;

type SiteInfo = { site: string; name: string; summary: string };

/** /llms.txt: name, summary and one described link per page, grouped as in the sidebar. */
export function buildLlmsIndex(pages: readonly LlmsPage[], { site, name, summary }: SiteInfo): string {
	const lines = [`# ${name}`, '', `> ${summary}`, '', `Contenido completo en un solo fichero: ${new URL('/llms-full.txt', site).href}`];
	let group: string | undefined;
	for (const page of pages) {
		if (page.group !== group) {
			group = page.group;
			lines.push('', `## ${group}`, '');
		}
		lines.push(`- [${page.title}](${pageUrl(page.id, site)})${page.description ? `: ${page.description}` : ''}`);
	}
	return `${lines.join('\n')}\n`;
}

/** /llms-full.txt: the content of every page, in sidebar order. */
export function buildLlmsFull(pages: readonly LlmsPage[], info: SiteInfo, replacements: Replacements = {}): string {
	const sections = pages.map(
		(page) => `# ${page.title}\n\nFuente: ${pageUrl(page.id, info.site)}\n\n${toPlainMarkdown(page, info.site, replacements)}`,
	);
	return `# ${info.name}\n\n> ${info.summary}\n\n---\n\n${sections.join('\n\n---\n\n')}\n`;
}
