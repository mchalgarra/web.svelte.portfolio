import type { Handle } from '@sveltejs/kit';

const CANONICAL_ORIGIN = 'https://mchalgarra.com';

export const handle: Handle = async ({ event, resolve }) => {
	// Use the incoming Host when available, even if adapter-node's ORIGIN is fixed.
	const hostname =
		event.request.headers.get('host')?.toLowerCase().replace(/:\d+$/, '') ?? event.url.hostname;

	if (hostname === 'www.mchalgarra.com') {
		return new Response(null, {
			status: 308,
			headers: { location: CANONICAL_ORIGIN + event.url.pathname + event.url.search }
		});
	}

	return resolve(event);
};
