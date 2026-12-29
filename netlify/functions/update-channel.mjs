import { getStore } from '@netlify/blobs';
import { refresh } from '../lib/channel.mjs';

export const config = { schedule: '0 6 * * *' };

export default async function updateChannel() {
    if (!process.env.YOUTUBE_API_KEY) return;
    await refresh(getStore('youtube-channel'), process.env.YOUTUBE_API_KEY);
}
