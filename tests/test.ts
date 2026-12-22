import { expect, test } from '@playwright/test';

const baseURL = 'http://localhost:4173';
const canonical = 'https://mchalgarra.com/';

test('homepage exposes its canonical URL in the server-rendered HTML', async ({ request }) => {
	const response = await request.get(baseURL + '/');
	expect(response.ok()).toBeTruthy();
	const html = await response.text();
	const canonicalTag = html.match(/<link\b[^>]*\brel="canonical"[^>]*>/i);
	expect(canonicalTag?.[0]).toContain('href="' + canonical + '"');
	expect(html).toContain('Michell Algarra | Software Engineer');
});

test('robots.txt and sitemap.xml are available and reference the canonical origin', async ({
	request
}) => {
	const robots = await request.get(baseURL + '/robots.txt');
	expect(robots.ok()).toBeTruthy();
	expect(await robots.text()).toContain('Sitemap: ' + canonical + 'sitemap.xml');

	const sitemap = await request.get(baseURL + '/sitemap.xml');
	expect(sitemap.ok()).toBeTruthy();
	expect(await sitemap.text()).toContain('<loc>' + canonical + '</loc>');
});
