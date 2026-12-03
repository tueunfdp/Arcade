import type { Metadata } from 'next';
import { INITIAL_GAMES } from '@/data/games';

const SITE = 'https://playpal.tech';
const GENRES = Array.from(new Set(INITIAL_GAMES.map((game) => game.category))).map((value) => ({
  key: `genre-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`,
  label: value,
  description: `Browse free ${value.toLowerCase()} games and play them instantly in your browser. Discover hand-picked ${value.toLowerCase()} games for desktop and mobile on PlayPal.`,
  matches: (game: (typeof INITIAL_GAMES)[number]) => game.category === value,
}));

function platformFor(game: (typeof INITIAL_GAMES)[number]) {
  const source = `${game.engine} ${game.playableUrl ?? ''}`.toLowerCase();
  const core = source.match(/\b(nes|snes|gba|gbc|n64|nds|ps1|psx)\b/);
  if (core) return core[1].toUpperCase() === 'PSX' ? 'PS1' : core[1].toUpperCase();
  if (source.includes('ruffle') || source.includes('flash') || source.includes('/flash/')) return 'Flash';
  if (source.includes('three.js') || source.includes('webgl')) return 'WebGL';
  return 'HTML5';
}

const PLATFORM_INFO: Record<string, { label: string; description: string }> = {
  HTML5: { label: 'HTML5 Games', description: 'Play free HTML5 games online, with no downloads or installs. Explore fast-loading arcade, puzzle, racing, and casual games on PlayPal.' },
  Flash: { label: 'Flash Games', description: 'Play classic Flash games online with Ruffle emulation in your browser. Rediscover arcade favorites without installing a Flash player.' },
  NES: { label: 'NES Games', description: 'Play classic NES games online in your browser. Browse retro Nintendo favorites and start playing on PlayPal.' },
  SNES: { label: 'SNES Games', description: 'Play classic Super Nintendo games online in your browser. Explore SNES adventures, arcade hits, and more on PlayPal.' },
  GBA: { label: 'Game Boy Advance Games', description: 'Play Game Boy Advance classics online in your browser. Explore portable adventures, RPGs, and arcade favorites on PlayPal.' },
  GBC: { label: 'Game Boy Color Games', description: 'Play Game Boy Color classics online in your browser. Discover portable retro adventures and arcade games on PlayPal.' },
  N64: { label: 'Nintendo 64 Games', description: 'Play Nintendo 64 classics online in your browser. Revisit 3D adventures, racing games, and multiplayer favorites on PlayPal.' },
  NDS: { label: 'Nintendo DS Games', description: 'Play Nintendo DS games online in your browser. Explore handheld adventures and classics on PlayPal.' },
  PS1: { label: 'PlayStation Games', description: 'Play classic PlayStation games online in your browser. Discover retro action, adventure, and arcade games on PlayPal.' },
  WebGL: { label: 'WebGL and Three.js Games', description: 'Play free browser games built with WebGL and Three.js. Explore immersive 3D arcade experiences on PlayPal.' },
};

const PLATFORMS = Array.from(new Set(INITIAL_GAMES.map(platformFor))).map((platform) => ({
  key: `platform-${platform.toLowerCase()}`,
  label: PLATFORM_INFO[platform]?.label ?? `${platform} Games`,
  description: PLATFORM_INFO[platform]?.description ?? `Browse and play free ${platform} games online on PlayPal.`,
  matches: (game: (typeof INITIAL_GAMES)[number]) => platformFor(game) === platform,
}));

const COLLECTIONS = [...GENRES, ...PLATFORMS];

export function generateStaticParams() {
  return COLLECTIONS.map(({ key }) => ({ slug: key }));
}

function collection(slug: string) {
  return COLLECTIONS.find(({ key }) => key === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = collection(params.slug);
  if (!item) return { title: 'Collection Not Found | PlayPal', robots: { index: false, follow: false } };
  const title = `Play Free ${item.label} Online | PlayPal`;
  const canonical = `${SITE}/collections/${item.key}/`;
  return {
    title: { absolute: title },
    description: item.description,
    alternates: { canonical },
    openGraph: { type: 'website', siteName: 'PlayPal', title, description: item.description, url: canonical, images: [`${SITE}/playpal-logo.png`] },
    twitter: { card: 'summary_large_image', title, description: item.description, images: [`${SITE}/playpal-logo.png`] },
  };
}

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const item = collection(params.slug);
  if (!item) return <main className="mx-auto max-w-5xl p-8 text-white"><h1>Collection not found</h1><a href="/">Return to PlayPal</a></main>;
  const games = INITIAL_GAMES.filter(item.matches);
  return (
    <main className="min-h-screen bg-[#05060c] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-cyan-300 hover:text-cyan-200">← PlayPal Arcade</a>
        <header className="mt-8 max-w-3xl">
          <h1 className="font-display text-3xl font-black sm:text-5xl">{item.label}</h1>
          <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
          <p className="mt-2 text-sm text-slate-400">{games.length} games ready to play in your browser.</p>
        </header>
        <nav aria-label="Browse game collections" className="mt-8 flex flex-wrap gap-2">
          {COLLECTIONS.map((link) => <a key={link.key} href={`/collections/${link.key}/`} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200">{link.label}</a>)}
        </nav>
        <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <a key={game.id} href={`/game/${game.id}/`} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-cyan-400/50">
              {/* Static public assets are intentionally used here for export compatibility. */}
              <img src={game.thumb} alt={`${game.title} thumbnail`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-4"><h2 className="font-bold text-cyan-100">{game.title}</h2><p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-400">{game.desc}</p><span className="mt-3 inline-block text-xs font-bold text-cyan-300">Play game →</span></div>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
