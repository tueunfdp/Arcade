import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INITIAL_GAMES } from '@/data/games';
import { consolePath, genrePath, platformSlugForGame, toSlug } from '@/data/collections';
import { GamePlayerClient } from './GamePlayerClient';

const SITE = 'https://playpal.tech';

function getPlatform(game: (typeof INITIAL_GAMES)[number]) {
  const source = `${game.engine} ${game.playableUrl ?? ''}`.toLowerCase();
  const core = source.match(/\b(nes|snes|gba|gbc|n64|nds|ps1|psx)\b/);
  if (core) return core[1].toUpperCase() === 'PSX' ? 'PS1' : core[1].toUpperCase();
  if (source.includes('ruffle') || source.includes('flash') || source.includes('/flash/')) return 'Flash (Ruffle)';
  if (source.includes('three.js') || source.includes('webgl')) return 'WebGL / Three.js';
  return 'HTML5';
}

function getDescription(game: (typeof INITIAL_GAMES)[number]) {
  const detail = game.desc?.trim();
  if (detail && detail.length >= 45) return `${detail} Play free online in your browser on PlayPal.`;
  return `Play ${game.title}, a free ${game.category} game for ${getPlatform(game)}. Start playing in your browser on PlayPal, with no download required.`;
}

export function generateStaticParams() {
  return INITIAL_GAMES.map((game) => ({ id: game.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const game = INITIAL_GAMES.find((item) => item.id === params.id);
  if (!game) return { title: 'Game Not Found | PlayPal', robots: { index: false, follow: false } };

  const title = `Play ${game.title} Free Online | PlayPal`;
  const description = getDescription(game).slice(0, 160);
  const canonical = `${SITE}/game/${game.id}/`;
  const image = `${SITE}${game.thumb.startsWith('/') ? game.thumb : `/${game.thumb}`}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website', siteName: 'PlayPal', title, description, url: canonical,
      images: [{ url: image, alt: `${game.title} game thumbnail` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default function GamePage({ params }: { params: { id: string } }) {
  const game = INITIAL_GAMES.find((item) => item.id === params.id);
  if (!game) notFound();

  const platform = getPlatform(game);
  const similarGames = INITIAL_GAMES.filter(
    (item) => item.id !== game.id && (item.category === game.category || getPlatform(item) === platform),
  ).slice(0, 6);
  const canonical = `${SITE}/game/${game.id}/`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: getDescription(game),
    image: `${SITE}${game.thumb.startsWith('/') ? game.thumb : `/${game.thumb}`}`,
    url: canonical,
    genre: game.category,
    gamePlatform: ['Web Browser', platform, game.engine],
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    author: { '@type': 'Organization', name: game.creator },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: game.rating.toFixed(2),
      bestRating: '5',
      worstRating: '1',
      ratingCount: Math.max(10, Math.round(game.plays / 100)),
    },
    publisher: { '@type': 'Organization', name: 'PlayPal', url: SITE },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <Script id="monetag-zone-12407229" strategy="afterInteractive">
        {`(function(s){s.dataset.zone='12407229',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script'))) `}
      </Script>
      <Script id="monetag-zone-12407268" strategy="afterInteractive">
        {`(function(s){s.dataset.zone='12407268',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script'))) `}
      </Script>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <GamePlayerClient game={game} allGames={INITIAL_GAMES} />
      <section className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-slate-200">
        <div className="rounded-2xl border border-white/10 bg-[#0c1228]/80 p-5 sm:p-7">
          <h2 className="font-display text-xl font-extrabold text-white">About {game.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{getDescription(game)}</p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
            <div><dt className="text-xs uppercase tracking-wider text-slate-400">Genre</dt><dd className="mt-1"><Link href={genrePath(toSlug(game.category))} className="text-cyan-200 hover:text-cyan-100">{game.category} games</Link></dd></div>
            <div><dt className="text-xs uppercase tracking-wider text-slate-400">Platform</dt><dd className="mt-1"><Link href={consolePath(platformSlugForGame(game))} className="text-cyan-200 hover:text-cyan-100">{platform} games</Link></dd></div>
            {game.controls && <div><dt className="text-xs uppercase tracking-wider text-slate-400">Controls</dt><dd className="mt-1">{game.controls}</dd></div>}
          </dl>
        </div>
        {similarGames.length > 0 && (
          <div className="mt-8">
            <h2 className="font-display text-xl font-extrabold text-white">Similar Games</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {similarGames.map((similar) => (
                <a key={similar.id} href={`/game/${similar.id}/`} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-400/50 hover:bg-white/[0.07]">
                  <span className="font-bold text-cyan-200">{similar.title}</span>
                  <span className="mt-1 block text-xs text-slate-400">{similar.category} · {getPlatform(similar)}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
