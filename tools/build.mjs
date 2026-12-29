import { cp, lstat, mkdir, readdir, rm } from 'node:fs/promises';
import { basename } from 'node:path';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const publicPaths = [
    'index.html',
    '404.html',
    'google4c7c8dcabc98779c.html',
    'robots.txt',
    'sitemap.xml',
    'style.css',
    'es/index.html',
    'css',
    'data',
    'img',
    'js',
    'hora-lavadora/privacy-policy.html',
    'space-hopper/privacy-policy.html',
    'slime-attack-youtube-playables',
];

const games = await readdir(new URL('games/', root), { withFileTypes: true });
for (const game of games) {
    if (!game.isDirectory() || game.name.startsWith('.')) continue;
    const path = `games/${encodeURIComponent(game.name)}`;
    const index = await lstat(new URL(`${path}/index.html`, root)).catch(error => {
        if (error.code !== 'ENOENT') throw error;
        return null;
    });
    if (index?.isFile()) publicPaths.push(path);
}

await rm(output, { recursive: true, force: true });
await mkdir(output);
await Promise.all(publicPaths.map(path => cp(new URL(path, root), new URL(path, output), {
    recursive: true,
    async filter(source) {
        if (basename(source).startsWith('.')) return false;
        const entry = await lstat(source);
        return entry.isFile() || entry.isDirectory();
    },
})));
