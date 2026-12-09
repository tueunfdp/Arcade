import Image from 'next/image';
import Link from 'next/link';
import type { GameItem } from '@/types/game';
import type { ConsoleCollection, GenreCollection } from '@/data/collections';
import { combinationPath, consolePath, genrePath, indexableCount } from '@/data/collections';

const SITE = 'https://playpal.tech';

type Crumb = { label: string; href?: string };

export function CollectionLanding({
  title,
  description,
  canonical,
  games,
  breadcrumbs,
  consoles,
  genres,
  context,
}: {
  title: string;
  description: string;
  canonical: string;
  games: GameItem[];
  breadcrumbs: Crumb[];
  consoles: ConsoleCollection[];
  genres: GenreCollection[];
  context: { console?: ConsoleCollection; genre?: GenreCollection };
}) {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    numberOfItems: games.length,
    itemListElement: games.map((game, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE}/game/${game.id}/`,
      name: game.title,
    })),
  };
  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'PlayPal', item: `${SITE}/` },
      ...breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: crumb.label,
        item: `${SITE}${crumb.href ?? canonical}`,
      })),
    ],
  };
  const coreDescription = description.trim().split(/\s+/).slice(0, 100).join(' ');
  const extraContext = coreDescription.split(/\s+/).length < 50
    ? 'Whether you want a quick session or a longer adventure, browse the titles below and choose a game that fits.'
    : '';
  const intro = `${coreDescription} ${extraContext} This collection includes ${games.length} ${games.length === 1 ? 'game' : 'games'}. Each listing opens a dedicated PlayPal game page with an overview, platform details, and controls when available. Use the related links below to browse other collections, compare platforms, or discover a new genre. Games launch in your browser, and no separate download is needed.`;
  const sameConsoleGenres = context.console
    ? genres.filter((genre) => indexableCount(games.filter((game) => context.console!.matches(game) && genre.matches(game)).length))
    : [];
  const sameGenreConsoles = context.genre
    ? consoles.filter((consoleCollection) => indexableCount(games.filter((game) => consoleCollection.matches(game) && context.genre!.matches(game)).length))
    : [];

  return (
    <main className="min-h-screen bg-[#05060c] px-4 py-10 text-white sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbList, itemList]).replace(/</g, '\\u003c') }} />
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="text-cyan-300 hover:text-cyan-200">PlayPal</Link></li>
            {breadcrumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {index === breadcrumbs.length - 1 ? <span aria-current="page" className="text-slate-200">{crumb.label}</span> : <Link href={crumb.href ?? '/'} className="hover:text-cyan-200">{crumb.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <header className="mt-8 max-w-4xl">
          <h1 className="font-display text-3xl font-black sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">{intro}</p>
          <p className="mt-3 text-sm text-slate-400">{games.length} games in this collection</p>
        </header>
        <section aria-label={`${title} list`} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <Link key={game.id} href={`/game/${game.id}/`} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-cyan-400/50">
              <Image src={game.thumb} alt={`${game.title} game thumbnail`} width={640} height={400} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-4"><h2 className="font-bold text-cyan-100">{game.title}</h2><p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-400">{game.desc}</p><span className="mt-3 inline-block text-xs font-bold text-cyan-300">Play game →</span></div>
            </Link>
          ))}
        </section>
        <aside aria-label="Explore related collections" className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
          {context.console && <CollectionLinks title={`More genres on ${context.console.label}`} links={sameConsoleGenres.map((genre) => ({ label: genre.label, href: combinationPath(context.console!.slug, genre.slug) }))} />}
          {context.genre && <CollectionLinks title={`${context.genre.label} games on other platforms`} links={sameGenreConsoles.filter((consoleCollection) => consoleCollection.slug !== context.console?.slug).map((consoleCollection) => ({ label: consoleCollection.label, href: combinationPath(consoleCollection.slug, context.genre!.slug) }))} />}
          {!context.console && !context.genre && <>
            <CollectionLinks title="Browse by platform" links={consoles.filter((item) => indexableCount(games.filter(item.matches).length)).map((item) => ({ label: item.label, href: consolePath(item.slug) }))} />
            <CollectionLinks title="Browse by genre" links={genres.filter((item) => indexableCount(games.filter(item.matches).length)).map((item) => ({ label: item.label, href: genrePath(item.slug) }))} />
          </>}
        </aside>
      </div>
    </main>
  );
}

function CollectionLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return <section><h2 className="font-display text-lg font-bold text-white">{title}</h2><ul className="mt-3 flex flex-wrap gap-2">{links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200">{link.label}</Link></li>)}</ul></section>;
}
