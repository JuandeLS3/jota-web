import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
    '.wasm': 'application/wasm', '.ico': 'image/x-icon'
};
const server = createServer(async (req, res) => {
    let path = new URL(req.url, 'http://127.0.0.1').pathname;
    if (path.endsWith('/')) path += 'index.html';
    const file = new URL('..' + path, import.meta.url);
    if (!/^\/(?:index\.html$|(?:es|css|img|js|data|games|slime-attack-youtube-playables)\/[\w./-]+$)/.test(path)
        || !(await stat(file).catch(() => null))?.isFile()) {
        res.writeHead(404).end();
        return;
    }
    res.writeHead(200, {
        'Content-Type': types[extname(path)] || 'application/octet-stream',
        'Cache-Control': 'no-store'
    });
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
});
server.listen(4173, '127.0.0.1', () => {
    console.log('Abre http://127.0.0.1:4173/es/ en tu navegador. Pulsa Ctrl+C para terminar.');
});
