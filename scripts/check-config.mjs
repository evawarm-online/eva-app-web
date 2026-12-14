// Fails the build if src/config/site.ts still contains [BRACKETED] placeholders.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(here, '../src/config/site.ts'), 'utf8');

const found = [];
const re = /^\s*(\w+):\s*'(\[[^']*\])'/gm;
let m;
while ((m = re.exec(source)) !== null) found.push({ field: m[1], value: m[2] });

if (found.length > 0) {
  console.error('\nBuild blocked: unfilled placeholders in src/config/site.ts\n');
  for (const { field, value } of found) console.error(`  ${field} = ${value}`);
  console.error('\nThese render verbatim on /privacy and /contact and will fail Google OAuth verification.\n');
  process.exit(1);
}
console.log('config check passed: no placeholders in src/config/site.ts');
