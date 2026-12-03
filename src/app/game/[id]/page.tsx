import type { Metadata } from 'next';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { INITIAL_GAMES } from '@/data/games';
import { GamePlayerClient } from './GamePlayerClient';

export function generateStaticParams() {
  return INITIAL_GAMES.map((game) => ({
    id: game.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const game = INITIAL_GAMES.find((g) => g.id === params.id);
  if (!game) {
    return { title: 'Game Not Found' };
  }

  const title = `Play ${game.title} Online Free`;
  const description = game.desc || `Play ${game.title} (${game.engine}) free in your browser on PlayPal.`;
  const url = `/game/${game.id}/`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      url,
      title: `${title} | PlayPal`,
      description,
      images: [
        {
          url: game.thumb,
          alt: game.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | PlayPal`,
      description,
      images: [game.thumb],
    },
  };
}

export default function GamePage({ params }: { params: { id: string } }) {
  const game = INITIAL_GAMES.find((g) => g.id === params.id);

  if (!game) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.desc,
    image: `https://playpal.tech${game.thumb}`,
    url: `https://playpal.tech/game/${game.id}/`,
    genre: game.category,
    gamePlatform: ['Web Browser', game.engine],
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    author: {
      '@type': 'Organization',
      name: game.creator,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: game.rating.toFixed(2),
      bestRating: '5',
      worstRating: '1',
      ratingCount: Math.max(10, Math.round(game.plays / 100)),
    },
  };

  return (
    <>
      <Script id="monetag-zone-12407229" strategy="afterInteractive">
        {`(function(s){s.dataset.zone='12407229',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
      </Script>
      <Script id="monetag-zone-12407268" strategy="afterInteractive">
        {`(function(s){s.dataset.zone='12407268',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
      </Script>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GamePlayerClient game={game} allGames={INITIAL_GAMES} />
    </>
  );
}
