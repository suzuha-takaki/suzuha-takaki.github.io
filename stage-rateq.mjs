// Stage only the workspace assets. Astro owns /rateq/index.html.
import { access, cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Usage: pnpm rateq <RaTeQ-web dist directory>');
const manifest = JSON.parse(await readFile(join(source, 'manifest.json'), 'utf8'));
const { file, css } = manifest['src/main.ts'];
for (const path of [file, ...css]) {
  if (!/^assets\/[\w.-]+$/.test(path)) throw new Error('Unexpected RaTeQ asset path');
  await access(join(source, path));
}
const target = 'public/rateq';
await mkdir('.astro', { recursive: true });
const temp = await mkdtemp('.astro/rateq-staging-');
await cp(join(source, 'assets'), join(temp, 'assets'), { recursive: true });
await writeFile(join(temp, 'entry.json'), JSON.stringify({ file, css }));
await rm(target, { recursive: true, force: true });
await rename(temp, target);
