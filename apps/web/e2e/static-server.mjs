// Minimal static file server for the exported site (apps/web/out),
// used by Playwright instead of `next start` (which cannot serve a
// static export). Built-in Node modules only — no dependencies.
//
// Behaviour:
// - Serves files from `out/` with correct content types
//   (including .wasm and .glb for the creature's local Draco/model).
// - Resolves extensionless routes: /about -> about.html,
//   / -> index.html.
// - Unknown paths serve the generated 404.html with HTTP 404.
// - Rejects path traversal outside the export directory.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const port = Number(process.env.PORT ?? 3100);

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

async function fileIfExists(candidate) {
  try {
    const info = await stat(candidate);
    return info.isFile() ? candidate : null;
  } catch {
    return null;
  }
}

async function resolveExportFile(urlPath) {
  const trimmed = urlPath.replace(/\/+$/, '') || '/';
  const resolved = path.resolve(root, `.${trimmed}`);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    return { traversal: true };
  }
  const candidates = [
    resolved,
    `${resolved}.html`,
    path.join(resolved, 'index.html'),
  ];
  for (const candidate of candidates) {
    const found = await fileIfExists(candidate);
    if (found) return { file: found };
  }
  // App Router payload requests use a dotted segment
  // (`/about/__next.about.__PAGE__.txt`), while the export stores the
  // payload nested (`about/__next.about/__PAGE__.txt`). Map the dotted
  // form onto the nested file; exact matches above always win first.
  const dotted = path.basename(resolved).match(/^(__next\..*)\.([^.]+)\.txt$/);
  if (dotted) {
    const nested = path.join(path.dirname(resolved), dotted[1], `${dotted[2]}.txt`);
    if (nested.startsWith(root + path.sep)) {
      const found = await fileIfExists(nested);
      if (found) return { file: found };
    }
  }
  return { file: null };
}

function send(res, status, contentType, body, requestPath, isHead) {
  const isHashedAsset = requestPath.startsWith('/_next/static/');
  res.writeHead(status, {
    'content-type': contentType,
    'content-length': Buffer.byteLength(body),
    'cache-control': isHashedAsset
      ? 'public, max-age=31536000, immutable'
      : 'no-cache',
  });
  res.end(isHead ? undefined : body);
}

const server = createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    let urlPath;
    try {
      urlPath = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400).end('Bad Request');
      return;
    }

    const { file, traversal } = await resolveExportFile(urlPath);
    if (traversal) {
      res.writeHead(403).end('Forbidden');
      return;
    }

    const target = file ?? (await fileIfExists(path.join(root, '404.html')));
    if (!target) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not Found');
      return;
    }
    const body = await readFile(target);
    const type = CONTENT_TYPES[path.extname(target).toLowerCase()] ?? 'application/octet-stream';
    send(res, file ? 200 : 404, type, body, urlPath, req.method === 'HEAD');
  } catch (error) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }).end(String(error));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving static export from ${root} on http://127.0.0.1:${port}`);
});
