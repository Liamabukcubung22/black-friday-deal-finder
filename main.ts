// TrueDeal — Black Friday Deal Finder 2026, entrypoint (Node 22, stdlib only).
//
// What this program does: it hands the static site in. It copies the site's
// own files (app/) and the screenshots of it running (screenshots/) from this
// repository into the output directory, then writes output/dossier.json with
// the vendored make.fun dossier library. The grader runs this file with no
// network, a read-only repository and a writable /output; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The dossier caps below are the competition's own (see the kit's
// reference/gate.json, quoted in the starter's main.ts): text up to 163840
// bytes, at most 4 screenshots of at most 256 KiB each, app/ at most 993
// entries and 16 MiB. Only text_max_bytes changes the dossier bytes; the
// other caps refuse an entry the scorer would refuse anyway.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function countEntries(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    n += 1;
    if (statSync(p).isDirectory()) n += countEntries(p);
  }
  return n;
}

function copyTree(src, dst) {
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true });
  return countEntries(dst);
}

const appEntries = copyTree(join(repoRoot, 'app'), join(outDir, 'app'));

let shotEntries = 0;
const shotsDir = join(repoRoot, 'screenshots');
if (existsSync(shotsDir)) {
  shotEntries = copyTree(shotsDir, join(outDir, 'screenshots'));
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `TrueDeal handed in: app/ (${appEntries} entries), screenshots/ (${shotEntries} files), ` +
    `dossier.json (${dossier.byteLength} bytes) -> ${outDir}`,
);
