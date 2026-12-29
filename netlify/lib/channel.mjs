export const channelId = 'UC6yftoy-gz_YeL6Y89zr_PA';

function total(value) {
    if (typeof value !== 'string' || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
        throw new Error('Invalid channel total');
    }
    return Number(value);
}

export async function refresh(store, key, request = fetch) {
    if (!key) throw new Error('Missing YOUTUBE_API_KEY');
    const url = new URL('https://www.googleapis.com/youtube/v3/channels');
    url.search = new URLSearchParams({ id: channelId, part: 'statistics' });
    const response = await request(url, {
        headers: { 'X-Goog-Api-Key': key },
        signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error('Channel request failed: ' + response.status);
    const stats = (await response.json()).items?.[0]?.statistics;
    if (!stats) throw new Error('Empty channel response');
    const snapshot = {
        views: total(stats.viewCount),
        subscribers: stats.hiddenSubscriberCount ? null : total(stats.subscriberCount),
        updatedAt: new Date().toISOString()
    };
    await store.setJSON('latest', snapshot);
}

export async function readStats(store) {
    const snapshot = await store.get('latest', { type: 'json' });
    if (!snapshot) return new Response(null, { status: 204 });
    return Response.json(snapshot, { headers: { 'Cache-Control': 'public, max-age=300' } });
}
