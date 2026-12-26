import { execFile } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, readFile, rm } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

export const PACKAGE_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
export const OUT_DIR = path.join(PACKAGE_ROOT, 'out');
export const DATA_JSON = path.join(
  PACKAGE_ROOT,
  'src',
  'data',
  'vietnam-events.json'
);
export const E2E_DIR = path.join(PACKAGE_ROOT, 'e2e');

export const VIEWPORT = { width: 1440, height: 900 };
export const DEVICE_SCALE = 2;
export const SETTLE_MS = 400;
// Must match `basePath` in next.config.ts — asset URLs in out/ are prefixed
// with it, so the static server strips it before resolving files.
export const BASE_PATH = '/theo.dong.lich.su';

export const GIF_FPS = 10;
export const GIF_WIDTH = 960;
const execFileAsync = promisify(execFile);

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

export function startStaticServer(
  directory: string
): Promise<{ server: Server; port: number }> {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      let pathname = decodeURIComponent(url.pathname);
      if (pathname.startsWith(BASE_PATH)) {
        pathname = pathname.slice(BASE_PATH.length) || '/';
      }
      if (pathname.endsWith('/')) pathname += 'index.html';
      const filePath = path.join(directory, pathname);
      if (!filePath.startsWith(directory) || !existsSync(filePath)) {
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('not found');
        return;
      }
      const body = await readFile(filePath);
      res.writeHead(200, {
        'content-type':
          MIME[path.extname(filePath)] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(body);
    } catch {
      res.writeHead(500).end('error');
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      resolve({ server, port });
    });
  });
}

export interface EventData {
  slug: string;
  title: string;
  year: number;
  month?: number;
  date_label: string;
  era: string;
  summary: string;
  tags: string[];
  sources: string[];
  difficulty: number;
  wiki: string;
}

export interface BundleData {
  eras: Array<{ slug: string; [key: string]: unknown }>;
  events: EventData[];
}

export function loadBundle(): BundleData | null {
  if (!existsSync(DATA_JSON)) return null;
  return JSON.parse(readFileSync(DATA_JSON, 'utf-8')) as BundleData;
}

export function collectRoutes(): Array<[string, string]> {
  const routes: Array<[string, string]> = [
    ['/', 'home'],
    ['/eras/', 'eras-index'],
    ['/graph/', 'knowledge-graph'],
    ['/play/', 'play-setup'],
  ];
  const data = loadBundle();
  if (data) {
    if (data.eras.length > 0) {
      routes.push([`/eras/${data.eras[0].slug}/`, 'era-detail']);
    }
    if (data.events.length > 0) {
      routes.push([`/events/${data.events[0].slug}/`, 'event-detail']);
    }
  }
  return routes;
}

/** Record a page video (webm) and convert it to a palette-optimized GIF. */
export async function saveVideoAsGif(
  videoPath: string | null,
  gifPath: string
): Promise<void> {
  if (!videoPath || !existsSync(videoPath)) return;
  await execFileAsync('ffmpeg', [
    '-y',
    '-i',
    videoPath,
    '-vf',
    `fps=${GIF_FPS},scale=${GIF_WIDTH}:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse`,
    gifPath,
  ]);
}

export async function ensureDir(dir: string): Promise<void> {
  await mkdir(dir, { recursive: true });
}

export { rm };
