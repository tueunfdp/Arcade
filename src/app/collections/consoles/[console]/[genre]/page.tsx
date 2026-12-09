import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CollectionLanding } from '@/components/CollectionLanding';
import { CONSOLE_COLLECTIONS, GENRE_COLLECTIONS, combinationPath, consolePath, findConsole, findGenre, gamesForCombination, indexableCount } from '@/data/collections';

const SITE = 'https://playpal.tech';

export function generateStaticParams() {
  return CONSOLE_COLLECTIONS.flatMap((consoleCollection) => GENRE_COLLECTIONS
    .filter((genreCollection) => gamesForCombination(consoleCollection, genreCollection).length > 0)
    .map((genreCollection) => ({ console: consoleCollection.slug, genre: genreCollection.slug })));
}

export function generateMetadata({ params }: { params: { console: string; genre: string } }): Metadata {
  const consoleCollection = findConsole(params.console);
  const genreCollection = findGenre(params.genre);
  if (!consoleCollection || !genreCollection) return { title: 'Collection Not Found | PlayPal', robots: { index: false, follow: true } };
  const games = gamesForCombination(consoleCollection, genreCollection);
  const canonical = combinationPath(consoleCollection.slug, genreCollection.slug);
  const title = `${genreCollection.label} Games on ${consoleCollection.label} | PlayPal`;
  const description = `Browse ${games.length} ${genreCollection.label.toLowerCase()} games for ${consoleCollection.label} on PlayPal. View game details and controls, then play these browser-ready titles online.`;
  return {
    title: { absolute: title }, description, alternates: { canonical },
    robots: indexableCount(games.length) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: 'website', siteName: 'PlayPal', title, description, url: canonical, images: [`${SITE}/playpal-logo.png`] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE}/playpal-logo.png`] },
  };
}

export default function ConsoleGenrePage({ params }: { params: { console: string; genre: string } }) {
  const consoleCollection = findConsole(params.console);
  const genreCollection = findGenre(params.genre);
  if (!consoleCollection || !genreCollection) notFound();
  const canonical = combinationPath(consoleCollection.slug, genreCollection.slug);
  const description = `${genreCollection.description} ${consoleCollection.description}`;
  return <CollectionLanding title={`${genreCollection.label} Games on ${consoleCollection.label}`} description={description} canonical={canonical} dataPath={`/collection-data/combinations/${consoleCollection.slug}/${genreCollection.slug}`} games={gamesForCombination(consoleCollection, genreCollection)} breadcrumbs={[{ label: 'Platforms', href: '/' }, { label: consoleCollection.label, href: consolePath(consoleCollection.slug) }, { label: genreCollection.label }]} consoles={CONSOLE_COLLECTIONS} genres={GENRE_COLLECTIONS} context={{ console: consoleCollection, genre: genreCollection }} />;
}
