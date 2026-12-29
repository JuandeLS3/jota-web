import test from 'node:test';
import assert from 'node:assert/strict';
import { refresh, readStats } from '../netlify/lib/channel.mjs';
import channelStats from '../netlify/functions/channel-stats.mjs';

function createStore() {
    const values = new Map();
    return {
        setJSON: (name, data) => values.set(name, data),
        get: name => values.get(name)
    };
}
const result = statistics => Response.json({ items: [{ statistics }] });

test('empty until first successful refresh, even without credentials', async () => {
    const store = createStore();
    await assert.rejects(refresh(store, ''), /YOUTUBE_API_KEY/);
    await assert.rejects(refresh(store, 'test', async () => Response.error()));
    assert.equal((await readStats(store)).status, 204);
});

test('invalid data and outages never replace valid counters', async () => {
    const store = createStore();
    await refresh(store, 'secret', async (url, options) => {
        assert.equal(options.headers['X-Goog-Api-Key'], 'secret');
        assert.equal(url.searchParams.get('part'), 'statistics');
        return result({ subscriberCount: '12300', viewCount: '2300010' });
    });
    const saved = await (await readStats(store)).json();
    assert.equal(saved.views, 2300010);
    assert.equal(saved.subscribers, 12300);
    assert.ok(Date.parse(saved.updatedAt));
    assert.ok(!JSON.stringify(saved).includes('secret'));
    for (const response of [Response.error(), Response.json({}), result({viewCount:'0'}), result({viewCount:'NaN'})]) {
        await assert.rejects(refresh(store, 'test', async () => response));
        assert.deepEqual(await (await readStats(store)).json(), saved);
    }
});

test('private subscriber totals stay hidden', async () => {
    const store = createStore();
    await refresh(store, 'test', async () => result({ hiddenSubscriberCount:true, viewCount:'123' }));
    assert.equal((await (await readStats(store)).json()).subscribers, null);
    assert.equal((await channelStats({method:'POST'})).status, 405);
});
