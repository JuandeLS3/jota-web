import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { access, stat } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
    '.wasm': 'application/wasm', '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml'
};
const publicPath = /^\/(?:index\.html|404\.html|(?:hora-lavadora|space-hopper)\/privacy-policy\.html|(?:es|css|img|js|data|games|slime-attack-youtube-playables)\/[\w./-]+)$/;
const serveBuild = process.argv.includes('--dist');
const root = new URL(serveBuild ? '../dist/' : '../', import.meta.url);
const allowedPath = serveBuild ? /^\/[\w./-]+$/ : publicPath;
const notFound = new URL('404.html', root);
if (serveBuild) await access(notFound);

const server = createServer(async (req, res) => {
    let path = new URL(req.url, 'http://127.0.0.1').pathname;
    if (path.endsWith('/')) path += 'index.html';
    let file = new URL('.' + path, root);
    let status = 200;
    if (!allowedPath.test(path) || !file.href.startsWith(root.href)
        || !(await stat(file).catch(() => null))?.isFile()) {
        path = '/404.html';
        file = notFound;
        status = 404;
    }
    res.writeHead(status, {
        'Content-Type': types[extname(path)] || 'application/octet-stream',
        'Cache-Control': 'no-store'
    });
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
});
server.listen(4173, '127.0.0.1', () => {
    console.log('Abre http://127.0.0.1:4173/es/ en tu navegador. Pulsa Ctrl+C para terminar.');
});
