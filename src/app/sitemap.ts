import type { MetadataRoute } from 'next';
import { INITIAL_GAMES } from '@/data/games';

const SITE_URL = 'https://playpal.tech';

function getPlatform(game: (typeof INITIAL_GAMES)[number]) {
  const source = `${game.engine} ${game.playableUrl ?? ''}`.toLowerCase();
  const core = source.match(/\b(nes|snes|gba|gbc|n64|nds|ps1|psx)\b/);
  if (core) return core[1].toLowerCase() === 'psx' ? 'ps1' : core[1].toLowerCase();
  if (source.includes('ruffle') || source.includes('flash') || source.includes('/flash/')) return 'flash';
  if (source.includes('three.js') || source.includes('webgl')) return 'webgl';
  return 'html5';
}

const genreSlug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const gameRoutes: MetadataRoute.Sitemap = INITIAL_GAMES.map((game) => ({
    url: `${SITE_URL}/game/${game.id}/`,
    lastModified: game.addedAt ? new Date(game.addedAt) : new Date('2026-12-01'),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
  const genreRoutes: MetadataRoute.Sitemap = Array.from(new Set(INITIAL_GAMES.map((game) => game.category))).map((category) => ({
    url: `${SITE_URL}/collections/genre-${genreSlug(category)}/`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
  const platformRoutes: MetadataRoute.Sitemap = Array.from(new Set(INITIAL_GAMES.map(getPlatform))).map((platform) => ({
    url: `${SITE_URL}/collections/platform-${platform}/`,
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
    ...genreRoutes,
    ...platformRoutes,
    ...gameRoutes,
  ];
}
