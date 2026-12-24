import type { APIRoute } from 'astro';
import { buildLlmsIndex } from '../lib/llms';
import { llmsContext, plainText } from '../lib/llms-pages';

export const GET: APIRoute = async ({ site }) => {
	const { pages, info } = await llmsContext(site);
	return plainText(buildLlmsIndex(pages, info));
};
