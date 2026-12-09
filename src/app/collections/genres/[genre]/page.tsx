import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CollectionLanding } from '@/components/CollectionLanding';
import { CONSOLE_COLLECTIONS, GENRE_COLLECTIONS, findGenre, gamesForGenre, genrePath, indexableCount } from '@/data/collections';

const SITE = 'https://playpal.tech';

export function generateStaticParams() {
  return GENRE_COLLECTIONS.map(({ slug }) => ({ genre: slug }));
}

export function generateMetadata({ params }: { params: { genre: string } }): Metadata {
  const collection = findGenre(params.genre);
  if (!collection) return { title: 'Collection Not Found | PlayPal', robots: { index: false, follow: true } };
  const games = gamesForGenre(collection);
  const canonical = genrePath(collection.slug);
  const title = `Play Free ${collection.label} Games Online | PlayPal`;
  const description = `Browse ${games.length} free ${collection.label.toLowerCase()} games online on PlayPal. Find browser and retro favorites, view controls, and explore related platforms.`;
  return {
    title: { absolute: title }, description, alternates: { canonical },
    robots: indexableCount(games.length) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: 'website', siteName: 'PlayPal', title, description, url: canonical, images: [`${SITE}/playpal-logo.png`] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE}/playpal-logo.png`] },
  };
}

export default function GenrePage({ params }: { params: { genre: string } }) {
  const collection = findGenre(params.genre);
  if (!collection) notFound();
  return <CollectionLanding title={`${collection.label} Games`} description={collection.description} canonical={genrePath(collection.slug)} dataPath={`/collection-data/genres/${collection.slug}`} games={gamesForGenre(collection)} breadcrumbs={[{ label: 'Genres', href: '/' }, { label: collection.label }]} consoles={CONSOLE_COLLECTIONS} genres={GENRE_COLLECTIONS} context={{ genre: collection }} />;
}
