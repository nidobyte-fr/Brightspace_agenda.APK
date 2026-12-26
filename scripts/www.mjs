// Prépare www/ (contenu web de l'application) avant chaque « npx cap sync ».
// L'app vient du sous-module app-web (nidobyte-fr/Brightspace_agenda), les
// icônes de icones/. Ne rien modifier dans www/ : le dossier est recréé.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'app-web');
const www = join(root, 'www');

if (!existsSync(join(src, 'index.html'))) {
  console.error('Dossier app-web vide. Lancer : git submodule update --init');
  process.exit(1);
}

rmSync(www, { recursive: true, force: true });
mkdirSync(www);
for (const f of ['index.html', 'manifest.json', 'sw.js', 'LICENSE']) cpSync(join(src, f), join(www, f));
for (const f of readdirSync(join(root, 'icones'))) {
  if (f.endsWith('.png')) cpSync(join(root, 'icones', f), join(www, f));
}

const v = readFileSync(join(src, 'sw.js'), 'utf8').match(/\bVERSION\s*=\s*'([^']+)'|SHELL_VER\s*=\s*'[a-z-]*(v\d+)'/);
console.log(`www/ prêt : app ${v ? v[1] || v[2] : 'de version inconnue'}`);
