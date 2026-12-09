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

export const platformSlugForGame = (game: Pick<GameItem, 'engine' | 'playableUrl'>) => {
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
  html5: { label: 'HTML5', description: 'Play HTML5 games online on PlayPal, from quick arcade rounds and logic puzzles to racing and casual challenges. Each title runs in a modern browser, so you can start playing without an emulator, plugin, or software download.' },
  flash: { label: 'Flash', description: 'Revisit classic Flash games with Ruffle, the browser-based Flash emulator. This collection brings together arcade favorites and nostalgic web games that run without the discontinued Flash Player plugin.' },
  nes: { label: 'NES', description: 'Explore 8-bit favorites from the Nintendo Entertainment System, including arcade action, platform adventures, and classic role-playing games. Play the available NES selection in your browser with PlayPal’s retro emulator.' },
  snes: { label: 'SNES', description: 'Discover Super Nintendo classics across action, role-playing, racing, sports, and more. These 16-bit adventures bring detailed worlds and memorable soundtracks to PlayPal’s browser-based retro player.' },
  gbc: { label: 'Game Boy Color', description: 'Take a portable gaming break with Game Boy Color adventures, puzzles, and arcade favorites. Browse the handheld collection and revisit colorful classics through PlayPal’s browser-based retro player.' },
  gba: { label: 'Game Boy Advance', description: 'Browse Game Boy Advance adventures, role-playing games, and arcade challenges. The handheld collection brings portable favorites to your browser through PlayPal’s built-in retro emulator.' },
  n64: { label: 'Nintendo 64', description: 'Return to the 3D era with Nintendo 64 adventures, racing games, and action classics. Play these console favorites online through PlayPal’s browser-based retro emulator.' },
  nds: { label: 'Nintendo DS', description: 'Explore Nintendo DS games from the PlayPal retro catalog, including handheld adventures and distinctive dual-screen experiences. Launch available titles in your browser with the built-in emulator.' },
  ps1: { label: 'PlayStation', description: 'Revisit classic PlayStation games, from action and adventure to arcade-inspired releases. Play the available PS1 selection online through PlayPal’s browser-based retro emulator.' },
  webgl: { label: 'WebGL and Three.js', description: 'Explore 3D browser games built with WebGL and Three.js. This collection features immersive arcade experiences and interactive worlds that launch directly in a modern browser.' },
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
  Arcade: 'Arcade games are built around quick rounds, familiar mechanics, and high-score challenges. Find lively browser sessions and retro-inspired action, from classic-style shooters to games that are easy to pick up.',
  RPG: 'Role-playing games invite you to explore new worlds, grow your character, and follow quests at your own pace. Discover portable console adventures and browser-based RPGs, from short journeys to longer campaigns.',
  Racing: 'Race through winding tracks, dodge hazards, and chase a faster finish. This collection brings together racing games from retro consoles and the browser, with varied vehicles, courses, and arcade-style challenges.',
  Puzzle: 'Put observation, planning, and problem-solving to work in these puzzle games. Match patterns, find a route through each challenge, or take a quiet break with browser and retro titles from the PlayPal catalog.',
  'Puzzle / Logic': 'Solve patterns, plan your moves, and work through brain-teasing challenges in these puzzle and logic games. Browse PlayPal’s browser and retro selection, then open a title page for details about gameplay, controls, platform, and similar puzzles.',
  Fighting: 'Choose a fighter, learn the moves, and take on arcade or console battles. This collection gathers fighting games from across the PlayPal catalog. Each game has its own page with an overview, controls, platform details, and links to related titles.',
  Platformer: 'Jump across platforms, avoid hazards, and explore side-scrolling worlds. These games range from brisk arcade runs to longer adventures filled with tricky routes and hidden surprises.',
  Shooter: 'Aim carefully and take on enemies in this collection of shooter games. PlayPal includes browser-based action and retro console releases; each title page explains the game, shows its platform and controls, and links to other games you may enjoy.',
  Strategy: 'Plan ahead, manage resources, and outthink your opponents. This collection includes games built around careful decisions, tactical moves, and finding the right approach for each challenge.',
  'Idle / RPG': 'Build progress over time with idle games and role-playing adventures. Grow skills, collect rewards, and return to your game as its world develops through incremental and RPG-style play.',
  'Arcade Sports': 'Take the field, court, or table in fast-paced arcade sports games. These accessible challenges focus on quick decisions, lively competition, and familiar sports with an arcade twist.',
  Sports: 'Compete in sports-inspired games with quick, accessible gameplay. Find a mix of arcade-style contests and retro favorites across several sports, suited to a short session or a friendly high-score challenge.',
  Educational: 'Learn through playful challenges designed around numbers, words, memory, and observation. Explore educational games from the PlayPal catalog, then visit a title page for its overview, controls, platform details, and related activities.',
};

export const CONSOLE_COLLECTIONS: ConsoleCollection[] = Object.entries(consoleInfo)
  .map(([slug, info]) => ({ slug, ...info, matches: (game: GameItem) => platformSlugForGame(game) === slug }))
  .filter((collection) => INITIAL_GAMES.some(collection.matches));

export const GENRE_COLLECTIONS: GenreCollection[] = Array.from(new Set(INITIAL_GAMES.map((game) => game.category)))
  .map((category) => ({
    slug: toSlug(category),
    label: genreLabels[category] ?? category,
    description: genreDescriptions[category] ?? `Explore ${genreLabels[category] ?? category.toLowerCase()} games from the PlayPal catalog. Find browser and retro titles that share a style of play, and choose a challenge that suits your next gaming session.`,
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
