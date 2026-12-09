import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CollectionLanding } from '@/components/CollectionLanding';
import { CONSOLE_COLLECTIONS, GENRE_COLLECTIONS, consolePath, findConsole, gamesForConsole, indexableCount } from '@/data/collections';

const SITE = 'https://playpal.tech';

export function generateStaticParams() {
  return CONSOLE_COLLECTIONS.map(({ slug }) => ({ console: slug }));
}

export function generateMetadata({ params }: { params: { console: string } }): Metadata {
  const collection = findConsole(params.console);
  if (!collection) return { title: 'Collection Not Found | PlayPal', robots: { index: false, follow: true } };
  const games = gamesForConsole(collection);
  const canonical = consolePath(collection.slug);
  const title = `Play ${collection.label} Games Online | PlayPal`;
  const description = `Browse ${games.length} ${collection.label} games and play retro and browser favorites online on PlayPal. Explore game details, controls, and related genres.`;
  return {
    title: { absolute: title }, description, alternates: { canonical },
    robots: indexableCount(games.length) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: 'website', siteName: 'PlayPal', title, description, url: canonical, images: [`${SITE}/playpal-logo.png`] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE}/playpal-logo.png`] },
  };
}

export default function ConsolePage({ params }: { params: { console: string } }) {
  const collection = findConsole(params.console);
  if (!collection) notFound();
  return <CollectionLanding title={`${collection.label} Games`} description={collection.description} canonical={consolePath(collection.slug)} dataPath={`/collection-data/consoles/${collection.slug}`} games={gamesForConsole(collection)} breadcrumbs={[{ label: 'Platforms', href: '/' }, { label: collection.label }]} consoles={CONSOLE_COLLECTIONS} genres={GENRE_COLLECTIONS} context={{ console: collection }} />;
}
