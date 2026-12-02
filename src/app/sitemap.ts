import type { MetadataRoute } from 'next';
import { INITIAL_GAMES } from '@/data/games';

const SITE_URL = 'https://playpal.tech';

export default function sitemap(): MetadataRoute.Sitemap {
  const gameRoutes: MetadataRoute.Sitemap = INITIAL_GAMES.map((game) => ({
    url: `${SITE_URL}/game/${game.id}/`,
    lastModified: game.addedAt ? new Date(game.addedAt) : new Date('2026-12-01'),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...gameRoutes,
  ];
}
