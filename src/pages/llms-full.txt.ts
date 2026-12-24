import type { APIRoute } from 'astro';
import { buildLlmsFull } from '../lib/llms';
import { llmsContext, plainText } from '../lib/llms-pages';

export const GET: APIRoute = async ({ site }) => {
	const { pages, info, replacements } = await llmsContext(site);
	return plainText(buildLlmsFull(pages, info, replacements));
};
