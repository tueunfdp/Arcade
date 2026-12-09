const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const outputRoot = path.join(root, 'out', 'collection-data');
const gamesSource = fs.readFileSync(path.join(root, 'src/data/games.ts'), 'utf8');
const gamesMatch = gamesSource.match(/export const INITIAL_GAMES:\s*GameItem\[\]\s*=\s*(\[[\s\S]*?\n\]);/);

if (!gamesMatch) {
  throw new Error('Could not read INITIAL_GAMES from src/data/games.ts');
}

const games = JSON.parse(gamesMatch[1]);
const pageSize = 24;

if (fs.existsSync(outputRoot)) {
  fs.rmSync(outputRoot, { recursive: true, force: true });
}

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

const collections = new Map();
function addToCollection(key, game) {
  if (!collections.has(key)) collections.set(key, []);
  collections.get(key).push(game);
}

for (const game of games) {
  const consoleSlug = platformId(game);
  const genreSlug = slug(game.category);
  const compactGame = {
    id: game.id,
    title: game.title,
    thumb: game.thumb,
    desc: game.desc ?? '',
    creator: game.creator,
    engine: game.engine,
    category: game.category,
    rating: game.rating,
    plays: game.plays,
    isNew: game.isNew,
    playableUrl: game.playableUrl,
  };
  addToCollection(`consoles/${consoleSlug}`, compactGame);
  addToCollection(`genres/${genreSlug}`, compactGame);
  addToCollection(`combinations/${consoleSlug}/${genreSlug}`, compactGame);
}

let generatedFiles = 0;
for (const [collectionPath, collectionGames] of collections) {
  const pageCount = Math.ceil(collectionGames.length / pageSize);
  for (let page = 2; page <= pageCount; page += 1) {
    const pageGames = collectionGames.slice((page - 1) * pageSize, page * pageSize);
    const filePath = path.join(outputRoot, collectionPath, `page-${page}.json`);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify({ page, games: pageGames }), 'utf8');
    generatedFiles += 1;
  }
}

console.log(`Generated ${generatedFiles} on-demand game batches for ${collections.size} collections.`);
