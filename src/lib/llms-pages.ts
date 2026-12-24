import { getCollection } from 'astro:content';
import { FALLBACK_SITE_URL } from '../config/site.mjs';
import type { LlmsPage, Replacements } from './llms';
import { orderManualEntries } from './manual-order';
import { RESOURCE_TYPE_LABELS } from './resources-schema';
import { SITE_NAME } from './seo';
import { REPO_BRANCH, REPO_URL } from './site';

/** Sidebar pages and site data shared by /llms.txt and /llms-full.txt. */
export async function llmsContext(site: URL | undefined) {
	const pages: LlmsPage[] = orderManualEntries(await getCollection('docs')).map(({ group, entry }) => ({
		id: entry.id,
		title: entry.data.title,
		description: entry.data.description,
		group,
		body: entry.body ?? '',
	}));
	const resources = await getCollection('resources');
	const replacements: Replacements = {
		ResourceList: resources
			.map(({ data }) => `- [${data.title}](${data.url}) (${RESOURCE_TYPE_LABELS[data.type]}, ${data.lang})`)
			.join('\n'),
		OpenspecHistory: `Changes archivados y specs vigentes: ${REPO_URL}/tree/${REPO_BRANCH}/openspec`,
	};
	return {
		pages,
		replacements,
		info: {
			site: (site ?? new URL(FALLBACK_SITE_URL)).href,
			name: SITE_NAME,
			summary:
				'Guía en español para aprender desarrollo guiado por especificaciones (spec-driven development) con OpenSpec: instalación, flujo de trabajo, formato de specs, agentes, equipo y referencia.',
		},
	};
}

export const plainText = (body: string): Response =>
	new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
