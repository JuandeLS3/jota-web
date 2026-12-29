import { channelId } from '../lib/channel.mjs';
const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

export default async function youtubeVideos(request) {
    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });

    try {
        const upstream = await fetch(feed, { signal: AbortSignal.timeout(6500) });
        if (!upstream.ok || !upstream.headers.get('content-type')?.includes('xml')) {
            return new Response(null, { status: 502 });
        }

        return new Response(await upstream.text(), {
            headers: {
                'Content-Type': 'application/atom+xml; charset=utf-8',
                'Cache-Control': 'public, max-age=300',
                'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=1800, stale-while-revalidate=86400',
            },
        });
    } catch {
        return new Response(null, { status: 502 });
    }
}
