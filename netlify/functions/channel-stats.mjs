import { getStore } from '@netlify/blobs';
import { readStats } from '../lib/channel.mjs';

export default async function channelStats(request) {
    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
    try {
        return await readStats(getStore('youtube-channel'));
    } catch {
        return new Response(null, { status: 503 });
    }
}
