import Link from 'next/link';
import { Gamepad2 } from 'lucide-react';
import type { GameItem } from '@/types/game';
import type { ConsoleCollection, GenreCollection } from '@/data/collections';
import { combinationPath, consolePath, genrePath, gamesForCombination, gamesForConsole, gamesForGenre, indexableCount } from '@/data/collections';
import { CollectionGameGrid } from '@/components/CollectionGameGrid';
import { CollectionArcadeShell } from '@/components/CollectionArcadeShell';

const SITE = 'https://playpal.tech';

type Crumb = { label: string; href?: string };

export function CollectionLanding({
  title,
  description,
  canonical,
  dataPath,
  games,
  breadcrumbs,
  consoles,
  genres,
  context,
}: {
  title: string;
  description: string;
  canonical: string;
  dataPath: string;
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
  const overviewStart = description.trim().split(/\s+/).slice(0, 65).join(' ');
  const overviewTail = `Browse ${title.toLowerCase()} on PlayPal and compare the available titles, from quick sessions to longer adventures. Open a game to learn about its gameplay, check its platform and controls when available, and start playing in your browser. Find a new favorite across this collection and enjoy retro and browser experiences without a separate game client.`;
  const overviewWords = `${overviewStart} ${overviewTail}`.split(/\s+/);
  const overviewPadding = 'The catalog includes approachable picks for new players alongside familiar systems and genres.';
  const seoOverview = [...overviewWords, ...(overviewWords.length < 90 ? overviewPadding.split(/\s+/) : [])].slice(0, 120).join(' ');
  const summary = context.console && context.genre
    ? `Explore ${context.genre.label} favorites available on ${context.console.label}.`
    : context.console
      ? `Browse ${context.console.label} games and find a browser-ready favorite.`
      : `Explore ${context.genre?.label ?? 'browser'} games and find your next favorite.`;
  const sameConsoleGenres = context.console
    ? genres.filter((genre) => indexableCount(games.filter((game) => context.console!.matches(game) && genre.matches(game)).length))
    : [];
  const sameGenreConsoles = context.genre
    ? consoles.filter((consoleCollection) => indexableCount(games.filter((game) => consoleCollection.matches(game) && context.genre!.matches(game)).length))
    : [];

  return (
    <CollectionArcadeShell>
    <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col gap-6 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbList, itemList]).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link prefetch={false} href="/" className="text-cyan-300 hover:text-cyan-200">PlayPal</Link></li>
            {breadcrumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {index === breadcrumbs.length - 1 ? <span aria-current="page" className="text-slate-200">{crumb.label}</span> : <Link prefetch={false} href={crumb.href ?? '/'} className="hover:text-cyan-200">{crumb.label}</Link>}
              </li>
            ))}
          </ol>
      </nav>
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-black sm:text-5xl">{title}</h1>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-tech font-bold text-cyan-200">{games.length} {games.length === 1 ? 'game' : 'games'}</span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{summary}</p>
      </header>
      <CollectionFilterBars consoles={consoles} genres={genres} context={context} />
      <CollectionGameGrid initialGames={games.slice(0, 24)} totalGames={games.length} dataPath={dataPath} title={title} />
      <section aria-labelledby="collection-overview" className="rounded-2xl border border-cyan-400/20 bg-[#0c1228]/85 p-5 shadow-xl shadow-cyan-950/20 sm:p-7">
        <h2 id="collection-overview" className="font-display text-xl font-extrabold text-white">About {title}</h2>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">{seoOverview}</p>
      </section>
        <aside aria-label="Explore related collections" className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
          {context.console && <CollectionLinks title={`More genres on ${context.console.label}`} links={sameConsoleGenres.map((genre) => ({ label: genre.label, href: combinationPath(context.console!.slug, genre.slug) }))} />}
          {context.genre && <CollectionLinks title={`${context.genre.label} games on other platforms`} links={sameGenreConsoles.filter((consoleCollection) => consoleCollection.slug !== context.console?.slug).map((consoleCollection) => ({ label: consoleCollection.label, href: combinationPath(consoleCollection.slug, context.genre!.slug) }))} />}
          {!context.console && !context.genre && <>
            <CollectionLinks title="Browse by platform" links={consoles.filter((item) => indexableCount(games.filter(item.matches).length)).map((item) => ({ label: item.label, href: consolePath(item.slug) }))} />
            <CollectionLinks title="Browse by genre" links={genres.filter((item) => indexableCount(games.filter(item.matches).length)).map((item) => ({ label: item.label, href: genrePath(item.slug) }))} />
          </>}
        </aside>
    </main>
    </CollectionArcadeShell>
  );
}

function CollectionFilterBars({
  consoles,
  genres,
  context,
}: {
  consoles: ConsoleCollection[];
  genres: GenreCollection[];
  context: { console?: ConsoleCollection; genre?: GenreCollection };
}) {
  const consoleOptions = consoles.map((item) => ({
    item,
    count: context.genre ? gamesForCombination(item, context.genre).length : gamesForConsole(item).length,
    href: context.genre ? combinationPath(item.slug, context.genre.slug) : consolePath(item.slug),
  })).filter((option) => option.count > 0);
  const genreOptions = genres.map((item) => ({
    item,
    count: context.console ? gamesForCombination(context.console, item).length : gamesForGenre(item).length,
    href: context.console ? combinationPath(context.console.slug, item.slug) : genrePath(item.slug),
  })).filter((option) => option.count > 0);
  const allSystemsHref = context.genre ? genrePath(context.genre.slug) : '/';
  const allGamesHref = context.console ? consolePath(context.console.slug) : '/';
  const allSystemsCount = context.genre ? gamesForGenre(context.genre).length : consoleOptions.reduce((sum, option) => sum + option.count, 0);
  const allGamesCount = context.console ? gamesForConsole(context.console).length : genreOptions.reduce((sum, option) => sum + option.count, 0);
  const systemActive = !context.console;
  const genresActive = !context.genre;

  return (
    <section aria-label="Filter game collections" className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
      <nav aria-label="Filter by system" className="flex items-center gap-2 overflow-x-auto border-b border-white/5 pb-2.5 scrollbar-none">
        <span className="mr-1 shrink-0 text-xs font-tech uppercase tracking-widest text-slate-400">System:</span>
        <Link prefetch={false} href={allSystemsHref} aria-current={systemActive ? 'page' : undefined} className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-tech font-bold transition-all ${systemActive ? 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/20' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-emerald-400/50 hover:text-white'}`}>
          <Gamepad2 aria-hidden="true" className="h-3.5 w-3.5" /><span>All Systems</span><CountBadge count={allSystemsCount} />
        </Link>
        {consoleOptions.map(({ item, count, href }) => (
          <Link prefetch={false} key={item.slug} href={href} title={count < 3 ? `${count} games; noindex because this collection has fewer than 3 games` : `${count} games`} aria-current={context.console?.slug === item.slug ? 'page' : undefined} className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-tech font-bold transition-all ${context.console?.slug === item.slug ? 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/20' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-emerald-400/50 hover:text-white'}`}>
            <Gamepad2 aria-hidden="true" className="h-3.5 w-3.5" /><span>{item.label}</span><CountBadge count={count} />
          </Link>
        ))}
      </nav>
      <nav aria-label="Filter by genre" className="flex items-center gap-2 overflow-x-auto pt-1 scrollbar-none">
        <span className="mr-1 shrink-0 text-xs font-tech uppercase tracking-widest text-slate-400">Genre:</span>
        <Link prefetch={false} href={allGamesHref} aria-current={genresActive ? 'page' : undefined} className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-display font-bold tracking-wide transition-all ${genresActive ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white'}`}>
          <span>ALL GAMES</span><CountBadge count={allGamesCount} />
        </Link>
        {genreOptions.map(({ item, count, href }) => (
          <Link prefetch={false} key={item.slug} href={href} title={count < 3 ? `${count} games; noindex because this collection has fewer than 3 games` : `${count} games`} aria-current={context.genre?.slug === item.slug ? 'page' : undefined} className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-display font-bold tracking-wide transition-all ${context.genre?.slug === item.slug ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white'}`}>
            <span>{item.label.toUpperCase()}</span><CountBadge count={count} />
          </Link>
        ))}
      </nav>
    </section>
  );
}

function CountBadge({ count }: { count: number }) {
  return <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] leading-none">{count}</span>;
}

function CollectionLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return <section><h2 className="font-display text-lg font-bold text-white">{title}</h2><ul className="mt-3 flex flex-wrap gap-2">{links.map((link) => <li key={link.href}><Link prefetch={false} href={link.href} className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200">{link.label}</Link></li>)}</ul></section>;
}
