// Night Shift Kart — hand-in program for the make.fun kart racer bounty.
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with buildDossier from the kit's vendored library,
// exactly as the starter's main.ts does.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = await buildDossier(
  join(root, 'game'),
  join(root, 'screenshots'),
);
writeFileSync(
  join(out, 'dossier.json'),
  typeof dossier === 'string' || dossier instanceof Uint8Array
    ? dossier
    : JSON.stringify(dossier),
);
console.log('Night Shift Kart: wrote game/, screenshots/ and dossier.json to ' + out);
