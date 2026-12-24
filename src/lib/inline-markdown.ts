const HTML_ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

const escapeHtml = (text: string): string => text.replace(/[&<>"]/g, (char) => HTML_ENTITIES[char]!);

/** Bold and links of a fragment without code spans. Only absolute https links stay clickable. */
function renderText(text: string): string {
	return escapeHtml(text)
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, href: string) =>
			href.startsWith('https://') ? `<a href="${href}" rel="noopener noreferrer">${label}</a>` : label,
		);
}

/** Inline Markdown (code, bold and links) as HTML. Everything else, HTML included, is escaped. */
export function renderInlineMarkdown(markdown: string): string {
	return markdown
		.split(/(`[^`]+`)/)
		.map((part) => (/^`[^`]+`$/.test(part) ? `<code>${escapeHtml(part.slice(1, -1))}</code>` : renderText(part)))
		.join('');
}
