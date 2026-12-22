import type { RequestEvent } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { handle } from './hooks.server';

function request(url: string, host?: string) {
	const event = {
		url: new URL(url),
		request: new Request(url, { headers: host ? { host } : {} })
	} as RequestEvent;

	return handle({ event, resolve: async () => new Response('OK') });
}

describe('canonical host redirect', () => {
	it('permanently redirects www while retaining path and query', async () => {
		const response = await request('https://www.mchalgarra.com/projects?ref=example');
		expect(response.status).toBe(308);
		expect(response.headers.get('location')).toBe('https://mchalgarra.com/projects?ref=example');
	});

	it('recognizes the incoming www host with a fixed adapter origin', async () => {
		const response = await request('https://mchalgarra.com/', 'www.mchalgarra.com:443');
		expect(response.status).toBe(308);
		expect(response.headers.get('location')).toBe('https://mchalgarra.com/');
	});

	it.each(['https://mchalgarra.com/', 'http://localhost:5173/', 'https://preview.example.com/'])(
		'does not redirect %s',
		async (url) => {
			const response = await request(url);
			expect(response.status).toBe(200);
		}
	);
});
