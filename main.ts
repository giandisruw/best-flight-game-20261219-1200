// Sky Courier: Ring Run — make.fun entry point.
//
// Copies the playable game and its screenshots into the output directory,
// then writes dossier.json describing exactly what was copied, using the
// vendored make.fun game library. Runs under Node 22+ with no build step:
//   node main.ts
// Outside the grader, set MAKEFUN_OUTPUT_DIR to choose the output folder.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly before copying anything if the entry is incomplete, so a
// broken checkout never produces a half-written output directory.
for (const required of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, required))) {
    throw new Error(`entry is incomplete: missing ${required}`);
  }
}
const shots = readdirSync(join(here, 'screenshots')).filter(f => /\.(png|jpe?g)$/i.test(f));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
}

mkdirSync(out, { recursive: true });
// Replace, never merge: stale files from an earlier run must not leak
// into the dossier the scorer rebuilds from this output.
for (const dir of ['game', 'screenshots']) {
  rmSync(join(out, dir), { recursive: true, force: true });
  cpSync(join(here, dir), join(out, dir), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`dossier.json written (${dossier.length} bytes) to ${out}`);
