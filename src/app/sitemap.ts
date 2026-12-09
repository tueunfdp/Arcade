import type { MetadataRoute } from 'next';
import { INITIAL_GAMES } from '@/data/games';
import {
  CONSOLE_COLLECTIONS,
  GENRE_COLLECTIONS,
  combinationPath,
  consolePath,
  gamesForCombination,
  gamesForConsole,
  gamesForGenre,
  genrePath,
  indexableCount,
} from '@/data/collections';

const SITE_URL = 'https://playpal.tech';

export default function sitemap(): MetadataRoute.Sitemap {
  const consoleRoutes = CONSOLE_COLLECTIONS
    .filter((collection) => indexableCount(gamesForConsole(collection).length))
    .map((collection) => ({ url: `${SITE_URL}${consolePath(collection.slug)}`, changeFrequency: 'weekly' as const, priority: 0.8 }));
  const genreRoutes = GENRE_COLLECTIONS
    .filter((collection) => indexableCount(gamesForGenre(collection).length))
    .map((collection) => ({ url: `${SITE_URL}${genrePath(collection.slug)}`, changeFrequency: 'weekly' as const, priority: 0.8 }));
  const combinationRoutes = CONSOLE_COLLECTIONS.flatMap((consoleCollection) => GENRE_COLLECTIONS
    .filter((genreCollection) => indexableCount(gamesForCombination(consoleCollection, genreCollection).length))
    .map((genreCollection) => ({ url: `${SITE_URL}${combinationPath(consoleCollection.slug, genreCollection.slug)}`, changeFrequency: 'weekly' as const, priority: 0.7 })));
  const gameRoutes: MetadataRoute.Sitemap = INITIAL_GAMES.map((game) => ({
    url: `${SITE_URL}/game/${game.id}/`,
    lastModified: game.addedAt ? new Date(game.addedAt) : new Date('2026-12-01'),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    ...consoleRoutes,
    ...genreRoutes,
    ...combinationRoutes,
    ...gameRoutes,
  ];
}
