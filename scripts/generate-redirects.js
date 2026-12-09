const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const gamesSource = fs.readFileSync(path.join(root, 'src/data/games.ts'), 'utf8');
const gamesMatch = gamesSource.match(/export const INITIAL_GAMES:\s*GameItem\[\]\s*=\s*(\[[\s\S]*?\n\]);/);

if (!gamesMatch) {
  throw new Error('Could not read INITIAL_GAMES from src/data/games.ts');
}

const games = JSON.parse(gamesMatch[1]);

function platformId(game) {
  const source = `${game.engine} ${game.playableUrl ?? ''}`.toLowerCase();
  const core = source.match(/\b(nes|snes|gba|gbc|n64|nds|ps1|psx)\b/);
  if (core) return core[1] === 'psx' ? 'ps1' : core[1];
  if (source.includes('ruffle') || source.includes('flash') || source.includes('/flash/')) return 'flash';
  if (source.includes('three.js') || source.includes('webgl')) return 'webgl';
  return 'html5';
}

function slug(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const redirects = new Map();
for (const game of games) {
  const platform = platformId(game);
  const genre = slug(game.category);
  redirects.set(`/collections/platform-${platform}`, `/collections/consoles/${platform}/`);
  redirects.set(`/collections/genre-${game.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`, `/collections/genres/${genre}/`);
}

const lines = [];
for (const [source, destination] of [...redirects.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  lines.push(`${source} ${destination} 301`);
  lines.push(`${source}/ ${destination} 301`);
}

fs.writeFileSync(path.join(root, 'public/_redirects'), `${lines.join('\n')}\n`, 'utf8');
console.log(`Generated ${lines.length} Cloudflare Pages redirect rules from ${games.length} games.`);
