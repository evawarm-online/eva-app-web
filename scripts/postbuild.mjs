import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const indexHtml = join(distDir, 'index.html');

if (!existsSync(indexHtml)) {
  throw new Error('dist/index.html not found after Vite build');
}

// Pre-create route directories with index.html so any static host serves HTTP 200
// for /privacy and /terms without requiring server-side rewrite rules.
for (const route of ['privacy', 'terms']) {
  const targetDir = join(distDir, route);
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(indexHtml, join(targetDir, 'index.html'));
}

copyFileSync(indexHtml, join(distDir, '404.html'));
console.log('Generated static route fallbacks for /privacy, /terms, and 404.html');
