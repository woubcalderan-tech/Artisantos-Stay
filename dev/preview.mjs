import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../website/', import.meta.url));
const port = Number(process.argv[2] ?? 4184);
const nested = '/artisantos-preview';
const types = {'.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg',
  '.jpeg':'image/jpeg', '.webp':'image/webp', '.avif':'image/avif', '.woff2':'font/woff2'};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, {Allow:'GET, HEAD'}).end();
    return;
  }

  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    const mount = pathname === nested || pathname.startsWith(nested + '/') ? nested : '';
    const filePath = pathname.slice(mount.length);
    if (/[\\:\0]/.test(filePath)) throw new Error('Invalid path');
    let file = resolve(root, '.' + filePath);
    const inside = relative(root, file);
    if (inside === '..' || inside.startsWith('..' + sep)) throw new Error('Outside website');

    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(308, {Location: url.pathname + '/' + url.search}).end();
        return;
      }
      file = join(file, 'index.html');
    }
    if (!(await stat(file)).isFile()) throw new Error('Not a file');

    response.writeHead(200, {
      'Content-Type': types[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log('Local preview http://127.0.0.1:' + port + '/');
  console.log('Nested-path preview http://127.0.0.1:' + port + nested + '/');
});
