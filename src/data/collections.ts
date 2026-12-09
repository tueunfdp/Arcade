import { INITIAL_GAMES } from '@/data/games';
import type { GameItem } from '@/types/game';

export type ConsoleCollection = {
  slug: string;
  label: string;
  description: string;
  matches: (game: GameItem) => boolean;
};

export type GenreCollection = {
  slug: string;
  label: string;
  description: string;
  matches: (game: GameItem) => boolean;
};

export const platformSlugForGame = (game: GameItem) => {
  const source = `${game.engine} ${game.playableUrl ?? ''}`.toLowerCase();
  const core = source.match(/\b(nes|snes|gba|gbc|n64|nds|ps1|psx)\b/);
  if (core) return core[1] === 'psx' ? 'ps1' : core[1];
  if (source.includes('ruffle') || source.includes('flash') || source.includes('/flash/')) return 'flash';
  if (source.includes('three.js') || source.includes('webgl')) return 'webgl';
  return 'html5';
};

export const toSlug = (value: string) =>
  value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const consoleInfo: Record<string, { label: string; description: string }> = {
  html5: { label: 'HTML5', description: 'Play original HTML5 browser games with no emulator or download. This collection covers quick arcade sessions, puzzles, racing challenges, and other games that launch directly in a modern browser.' },
  flash: { label: 'Flash', description: 'Revisit classic browser games through the Ruffle Flash emulator. These games are selected from the PlayPal catalog and run in your browser without requiring the discontinued Flash Player plugin.' },
  nes: { label: 'NES', description: 'Explore classic Nintendo Entertainment System games from the PlayPal retro catalog. Find arcade favorites, platform adventures, and other 8-bit games that can be played in your browser with the built-in emulator.' },
  snes: { label: 'SNES', description: 'Browse Super Nintendo classics spanning action, role-playing, racing, sports, and more. Play these 16-bit favorites online through the built-in emulator, with game controls available on each title page.' },
  gbc: { label: 'Game Boy Color', description: 'Discover handheld classics from the Game Boy Color library, including adventures, puzzle games, and arcade favorites. Each title opens in the browser-based retro player, so you can start playing without installing an emulator.' },
  gba: { label: 'Game Boy Advance', description: 'Browse portable Game Boy Advance adventures and arcade games. Play the available GBA titles online through PlayPal’s built-in emulator, and open each game page for its description and control guide.' },
  n64: { label: 'Nintendo 64', description: 'Return to 3D-era Nintendo 64 adventures, racing games, and action classics. This curated browser collection lets you open each available title from its own PlayPal page and play it with the built-in retro emulator.' },
  nds: { label: 'Nintendo DS', description: 'Find Nintendo DS games in the PlayPal retro catalog and launch them in your browser. The collection currently features a focused selection; each game page explains the title and provides access to the built-in emulator.' },
  ps1: { label: 'PlayStation', description: 'Browse classic PlayStation games available in the PlayPal catalog. Open a title page to learn about the game and start it in the browser-based retro player, with no separate emulator installation required.' },
  webgl: { label: 'WebGL and Three.js', description: 'Explore immersive browser games built with WebGL and Three.js. This collection highlights 3D experiences from the PlayPal catalog, with each game launching directly from its own page.' },
};

const genreLabels: Record<string, string> = {
  'Idle / RPG': 'Idle RPG',
  'Puzzle / Logic': 'Puzzle and Logic',
  'Arcade Sports': 'Arcade Sports',
  '3D Action': '3D Action',
  'Action / Adventure': 'Action Adventure',
  'RPG / Strategy': 'RPG Strategy',
  'Action / Platformer': 'Action Platformer',
  'Stealth / Action': 'Stealth Action',
  'Action / Horror': 'Action Horror',
  'Adventure / Survival': 'Adventure Survival',
};

const genreDescriptions: Record<string, string> = {
  Arcade: 'Fast rounds, familiar mechanics, and high-score challenges define arcade games. Browse this PlayPal collection to find quick browser sessions alongside retro arcade-inspired releases. Each listing links to a dedicated game page with its overview, controls, platform details, and a direct way to play.',
  RPG: 'Role-playing games invite you to explore worlds, develop characters, and follow quests at your own pace. Browse the RPG games available on PlayPal, from portable console adventures to browser-based experiences. Open a game page for its description, controls, platform information, and related titles before you start playing.',
  Racing: 'Race through tracks, dodge hazards, and compete for a faster finish in this collection of browser racing games. PlayPal brings together racing experiences across retro consoles and web games. Visit each title page to see its platform, learn the controls, and discover similar games in the catalog.',
  Puzzle: 'Put your observation, planning, and problem-solving skills to work with these puzzle games. The PlayPal collection includes browser originals and retro titles, with each game page offering a short overview, controls, platform details, and links to related games.',
  'Puzzle / Logic': 'Solve patterns, plan your moves, and work through brain-teasing challenges in these puzzle and logic games. Browse PlayPal’s browser and retro selection, then open a title page for details about gameplay, controls, platform, and similar puzzles.',
  Fighting: 'Choose a fighter, learn the moves, and take on arcade or console battles. This collection gathers fighting games from across the PlayPal catalog. Each game has its own page with an overview, controls, platform details, and links to related titles.',
  Platformer: 'Jump across platforms, avoid hazards, and explore side-scrolling worlds in these platform games. Discover browser and retro favorites on PlayPal, and visit each game page for its description, control guide, platform, and similar adventures.',
  Shooter: 'Aim carefully and take on enemies in this collection of shooter games. PlayPal includes browser-based action and retro console releases; each title page explains the game, shows its platform and controls, and links to other games you may enjoy.',
  Strategy: 'Plan ahead, manage resources, and outthink your opponents in these strategy games. Browse the titles available on PlayPal, then open each game page for a gameplay summary, controls, platform information, and more recommendations.',
  'Idle / RPG': 'Build progress over time in idle games and role-playing experiences. This PlayPal collection brings together incremental adventures and RPG-style games you can play in your browser. Each title page includes useful details, controls, platform information, and related games.',
  'Arcade Sports': 'Take the field, court, or table in these fast-paced arcade sports games. Browse sports titles from the PlayPal catalog and open a game page to see how it plays, which controls to use, and what similar games are available.',
  Sports: 'Compete in sports-inspired games with quick, accessible gameplay. This collection features titles from across the PlayPal browser and retro catalog. Each listing opens a dedicated page with game details, controls, platform information, and related recommendations.',
  Educational: 'Learn through playful challenges designed around numbers, words, memory, and observation. Explore educational games from the PlayPal catalog, then visit a title page for its overview, controls, platform details, and related activities.',
};

export const CONSOLE_COLLECTIONS: ConsoleCollection[] = Object.entries(consoleInfo)
  .map(([slug, info]) => ({ slug, ...info, matches: (game: GameItem) => platformSlugForGame(game) === slug }))
  .filter((collection) => INITIAL_GAMES.some(collection.matches));

export const GENRE_COLLECTIONS: GenreCollection[] = Array.from(new Set(INITIAL_GAMES.map((game) => game.category)))
  .map((category) => ({
    slug: toSlug(category),
    label: genreLabels[category] ?? category,
    description: genreDescriptions[category] ?? `Explore ${genreLabels[category] ?? category.toLowerCase()} games from the PlayPal catalog. This collection brings together browser and retro titles with a shared style of play. Open any game page for a useful overview, its controls and platform, and links to more games you can play online.`,
    matches: (game: GameItem) => game.category === category,
  }));

export function findConsole(slug: string) {
  return CONSOLE_COLLECTIONS.find((item) => item.slug === slug);
}

export function findGenre(slug: string) {
  return GENRE_COLLECTIONS.find((item) => item.slug === slug);
}

export function gamesForConsole(collection: ConsoleCollection) {
  return INITIAL_GAMES.filter(collection.matches);
}

export function gamesForGenre(collection: GenreCollection) {
  return INITIAL_GAMES.filter(collection.matches);
}

export function gamesForCombination(consoleCollection: ConsoleCollection, genreCollection: GenreCollection) {
  return INITIAL_GAMES.filter((game) => consoleCollection.matches(game) && genreCollection.matches(game));
}

export function indexableCount(count: number) {
  return count >= 3;
}

export function consolePath(consoleSlug: string) {
  return `/collections/consoles/${consoleSlug}/`;
}

export function genrePath(genreSlug: string) {
  return `/collections/genres/${genreSlug}/`;
}

export function combinationPath(consoleSlug: string, genreSlug: string) {
  return `${consolePath(consoleSlug)}${genreSlug}/`;
}
