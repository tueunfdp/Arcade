'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LoaderCircle } from 'lucide-react';
import type { GameItem } from '@/types/game';

type CollectionGame = Pick<GameItem, 'id' | 'title' | 'thumb' | 'desc'>;

const PAGE_SIZE = 24;

export function CollectionGameGrid({
  initialGames,
  totalGames,
  dataPath,
  title,
}: {
  initialGames: CollectionGame[];
  totalGames: number;
  dataPath: string;
  title: string;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleGames, setVisibleGames] = useState<CollectionGame[]>(initialGames);
  const [pageCache, setPageCache] = useState<Record<number, CollectionGame[]>>({ 1: initialGames });
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const totalPages = Math.ceil(totalGames / PAGE_SIZE);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter((page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1);

  const goToPage = async (page: number) => {
    const targetPage = Math.min(Math.max(page, 1), totalPages);
    if (targetPage === currentPage || isLoading) return;
    setLoadError(false);

    let nextGames = pageCache[targetPage];
    if (!nextGames) {
      setIsLoading(true);
      try {
        const response = await fetch(`${dataPath}/page-${targetPage}.json`);
        if (!response.ok) throw new Error(`Could not load page ${targetPage}`);
        const data = (await response.json()) as { games: CollectionGame[] };
        nextGames = data.games;
        setPageCache((previous) => ({ ...previous, [targetPage]: nextGames! }));
      } catch {
        setLoadError(true);
        setIsLoading(false);
        return;
      }
      setIsLoading(false);
    }

    setVisibleGames(nextGames);
    setCurrentPage(targetPage);
    document.getElementById('collection-games-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section id="collection-games-grid" aria-label={`${title} games`} className="scroll-mt-24 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visibleGames.map((game) => (
          <Link prefetch={false} key={game.id} href={`/game/${game.id}/`} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-cyan-400/50">
            <Image src={game.thumb} alt={`${game.title} game thumbnail`} width={640} height={400} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            <div className="p-4"><h2 className="font-bold text-cyan-100">{game.title}</h2><p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-400">{game.desc}</p><span className="mt-3 inline-block text-xs font-bold text-cyan-300">Play game →</span></div>
          </Link>
        ))}
      </section>

      {totalPages > 1 && (
        <nav aria-label="Game pages" className="flex flex-wrap items-center justify-center gap-2 py-8">
          <button type="button" onClick={() => void goToPage(currentPage - 1)} disabled={currentPage === 1 || isLoading} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-tech text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
          {pageNumbers.map((page, index) => (
            <span key={page} className="contents">
              {index > 0 && page - pageNumbers[index - 1] > 1 && <span className="px-1 text-slate-500" aria-hidden="true">…</span>}
              <button type="button" onClick={() => void goToPage(page)} disabled={isLoading} aria-current={currentPage === page ? 'page' : undefined} aria-label={`Page ${page}`} className={`h-9 min-w-9 rounded-xl border px-3 text-xs font-tech font-bold transition disabled:cursor-wait ${currentPage === page ? 'border-cyan-300 bg-cyan-400 text-slate-950' : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'}`}>{page}</button>
            </span>
          ))}
          <button type="button" onClick={() => void goToPage(currentPage + 1)} disabled={currentPage === totalPages || isLoading} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-tech text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
          <span className="ml-2 text-xs text-slate-500">Page {currentPage} of {totalPages}</span>
          {isLoading && <span role="status" className="ml-2 flex items-center gap-2 text-xs text-cyan-200"><LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />Loading games…</span>}
          {loadError && <span role="alert" className="ml-2 text-xs text-rose-300">Could not load this page. Please try again.</span>}
        </nav>
      )}
    </>
  );
}
