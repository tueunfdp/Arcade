'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Gamepad2,
  Volume2,
  VolumeX,
  Heart,
  Search,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';

import { INITIAL_GAMES } from '@/data/games';
import { GameItem } from '@/types/game';
import { useArcadeSFX } from '@/hooks/useArcadeSFX';
import { ThreeBackground } from '@/components/ThreeBackground';
import { ArcadeTicker } from '@/components/ArcadeTicker';
import { GameCard } from '@/components/GameCard';
import { consolePath, genrePath, toSlug } from '@/data/collections';

export default function ArcadePortalPage() {
  const { enabled: sfxEnabled, toggleSound, playBlip } = useArcadeSFX();

  const [games] = useState<GameItem[]>(INITIAL_GAMES);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedStudio, setSelectedStudio] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest' | 'title'>('newest');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const gamesPerPage = 24;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedFilter, selectedStudio, selectedPlatform, favoritesOnly, searchQuery, sortBy]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('playforge_favorites');
        if (stored) setFavorites(new Set(JSON.parse(stored)));
      } catch {
        // silent
      }
    }
  }, []);

  const saveFavorites = (next: Set<string>) => {
    setFavorites(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('playforge_favorites', JSON.stringify(Array.from(next)));
    }
  };

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites);
    if (next.has(id)) {
      next.delete(id);
      showToast('Removed from saved games');
    } else {
      next.add(id);
      showToast('Saved to favorites ♥');
    }
    saveFavorites(next);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((c) => (c === msg ? null : c)), 2800);
  };

  const getPlatform = (g: GameItem): string => {
    const eng = (g.engine || '').toLowerCase();
    const url = (g.playableUrl || '').toLowerCase();
    if (eng.includes('(nes)') || url.includes('core=nes')) return 'nes';
    if (eng.includes('(snes)') || url.includes('core=snes')) return 'snes';
    if (eng.includes('(gbc)') || url.includes('core=gbc')) return 'gbc';
    if (eng.includes('(gba)') || url.includes('core=gba')) return 'gba';
    if (eng.includes('(n64)') || url.includes('core=n64')) return 'n64';
    if (eng.includes('(nds)') || url.includes('core=nds')) return 'nds';
    if (eng.includes('(ps1)') || eng.includes('(psx)') || url.includes('core=psx')) return 'ps1';
    if (eng.includes('flash') || eng.includes('ruffle') || url.includes('/flash/')) return 'flash';
    return 'html5';
  };

  const platformCounts = useMemo(() => {
    const studioGames = games.filter((g) => selectedStudio === 'all' || g.creator === selectedStudio);
    const counts: Record<string, number> = {
      all: studioGames.length,
      html5: 0,
      nes: 0,
      snes: 0,
      gbc: 0,
      gba: 0,
      n64: 0,
      nds: 0,
      ps1: 0,
      flash: 0,
    };
    for (const g of studioGames) {
      const p = getPlatform(g);
      counts[p] = (counts[p] || 0) + 1;
    }
    return counts;
  }, [games, selectedStudio]);

  const filteredGames = useMemo(() => {
    let list = games.filter((g) => {
      if (selectedStudio !== 'all' && g.creator !== selectedStudio) return false;
      if (selectedPlatform !== 'all' && getPlatform(g) !== selectedPlatform) return false;
      if (selectedFilter === 'three' && g.engine !== 'Three.js') return false;
      if (selectedFilter === 'canvas' && g.engine !== 'HTML5 Canvas') return false;
      if (selectedFilter !== 'all' && selectedFilter !== 'three' && selectedFilter !== 'canvas') {
        const cat = g.category.toLowerCase();
        const flt = selectedFilter.toLowerCase();
        if (flt === 'arcade sports') {
          if (cat !== 'arcade sports' && cat !== 'sports') return false;
        } else if (flt === 'puzzle / logic') {
          if (cat !== 'puzzle / logic' && cat !== 'puzzle') return false;
        } else if (cat !== flt) {
          return false;
        }
      }
      if (favoritesOnly && !favorites.has(g.id)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (
          !g.title.toLowerCase().includes(q) &&
          !g.desc.toLowerCase().includes(q) &&
          !g.creator.toLowerCase().includes(q) &&
          !g.category.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });

    if (sortBy === 'newest') {
      return [...list].reverse().sort((a, b) => {
        const ta = a.addedAt ? Date.parse(a.addedAt) : 0;
        const tb = b.addedAt ? Date.parse(b.addedAt) : 0;
        if (tb !== ta) return tb - ta;
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      });
    }

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return b.plays - a.plays;
    });
  }, [games, selectedFilter, selectedStudio, selectedPlatform, favoritesOnly, favorites, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredGames.length / gamesPerPage));
  const paginatedGames = filteredGames.slice((currentPage - 1) * gamesPerPage, currentPage * gamesPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter((page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1);

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    document.getElementById('games-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroGame = games[0];

    const filterTabs = [
    { id: 'all', label: 'ALL GAMES' },
    { id: 'Platformer', label: 'PLATFORMER' },
    { id: 'Fighting', label: 'FIGHTING' },
    { id: 'Racing', label: 'RACING' },
    { id: 'RPG', label: 'RPG' },
    { id: 'Shooter', label: 'SHOOTER' },
    { id: 'Action / Adventure', label: 'ADVENTURE' },
    { id: 'Idle / RPG', label: 'IDLE / RPG' },
    { id: '3D Action', label: '3D ACTION' },
    { id: 'Arcade', label: 'ARCADE' },
    { id: 'Arcade Sports', label: 'SPORTS' },
    { id: 'Puzzle / Logic', label: 'PUZZLE' },
    { id: 'Educational', label: 'LEARN & KIDS' },
  ];

  const studioTabs = [
    { id: 'all', label: '🎮 ALL STUDIOS' },
    { id: 'Neo Studio', label: '⭐ NEO STUDIO' },
    { id: 'RDB Production', label: '🕹️ RDB PRODUCTION' },
  ];

  const platformTabs = [
    { id: 'all', label: 'All Systems', count: platformCounts.all },
    { id: 'html5', label: 'HTML5 Originals', count: platformCounts.html5 },
    { id: 'nes', label: 'NES', count: platformCounts.nes },
    { id: 'snes', label: 'SNES', count: platformCounts.snes },
    { id: 'gbc', label: 'GBC', count: platformCounts.gbc },
    { id: 'gba', label: 'GBA', count: platformCounts.gba },
    { id: 'n64', label: 'N64', count: platformCounts.n64 },
    { id: 'nds', label: 'NDS', count: platformCounts.nds },
    { id: 'ps1', label: 'PS1', count: platformCounts.ps1 },
    { id: 'flash', label: 'Flash', count: platformCounts.flash },
  ];

  const hasActiveFilters =
    selectedStudio !== 'all' ||
    selectedPlatform !== 'all' ||
    selectedFilter !== 'all' ||
    favoritesOnly ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    playBlip(520);
    setSelectedStudio('all');
    setSelectedPlatform('all');
    setSelectedFilter('all');
    setFavoritesOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <ThreeBackground />
      <ArcadeTicker />

      {/* Nav Header */}
      <header className="relative z-30 sticky top-0 bg-[#05060c]/85 backdrop-blur-xl border-b border-cyan-500/20 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        <div
          onClick={() => { playBlip(700); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-cyan-400/30 p-1 shadow-lg shadow-cyan-500/20 flex items-center justify-center overflow-hidden">
            <Image
              src="/playpal-logo.png"
              alt="PlayPal"
              width={40}
              height={40}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform"
            />
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-wide text-white flex items-center gap-2">
              <span>Play<span className="text-cyan-400">Pal</span></span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 font-tech">
                ARCADE
              </span>
            </span>
            <span className="text-[10px] font-tech text-slate-400 tracking-widest uppercase">
              CYBERNETIC HTML5 ARCADE
            </span>
          </div>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search games, creators..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white text-xs outline-none transition-all placeholder:text-slate-500 font-tech"
          />
        </div>

        <div className="flex items-center gap-2.5">
          {/* SFX Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center gap-2 text-xs font-tech transition-colors cursor-pointer"
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
            <span className={`w-2 h-2 rounded-full ${sfxEnabled ? 'bg-emerald-400' : 'bg-slate-600'}`} />
          </button>

          {/* Favorites */}
          <button
            type="button"
            onClick={() => { playBlip(520); setFavoritesOnly(!favoritesOnly); }}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-tech transition-colors cursor-pointer ${
              favoritesOnly
                ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-current text-rose-400' : ''}`} />
            <span className="hidden sm:inline">SAVED</span>
            <span className="px-1.5 rounded-full bg-black/50 text-[10px] font-bold">{favorites.size}</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">

        {/* Hero Banner */}
        {heroGame && (
          <section className="relative rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-br from-[#0c1228]/95 via-[#070914]/95 to-fuchsia-950/40 p-6 sm:p-10 shadow-2xl shadow-cyan-950/40 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-400 text-slate-950 text-xs font-display font-extrabold tracking-wider uppercase flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  FEATURED
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-tech">
                  {heroGame.engine}
                </span>
                {heroGame.isNew && (
                  <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 text-xs font-display font-bold">
                    NEW
                  </span>
                )}
              </div>

              <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-wide leading-tight">
                {heroGame.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {heroGame.desc}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/game/${heroGame.id}/`}
                  onClick={() => playBlip(700)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-display font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Gamepad2 className="w-5 h-5" />
                  PLAY NOW
                </Link>
              </div>
            </div>

            <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl shrink-0 group">
              <Image
                src={heroGame.thumb}
                alt={heroGame.title}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-tech text-white">
                <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15">
                  ★ {heroGame.rating.toFixed(2)}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-cyan-300">
                  {heroGame.plays.toLocaleString()} plays
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="flex flex-col gap-4">
          {/* Studio & Platform Bar */}
          <div className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            {/* Studio Tabs */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="shrink-0 text-xs font-tech text-slate-400 uppercase tracking-widest mr-1">Studio:</span>
                {studioTabs.map((tab) => {
                  const isActive = selectedStudio === tab.id;
                  const activeStyle =
                    tab.id === 'Neo Studio'
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 shadow-lg shadow-amber-400/25'
                      : tab.id === 'RDB Production'
                      ? 'bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white shadow-lg shadow-fuchsia-500/25'
                      : 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20';
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => { playBlip(600); setSelectedStudio(tab.id); }}
                      className={`shrink-0 px-4 py-1.5 rounded-xl text-xs font-display font-bold tracking-wide transition-all cursor-pointer ${
                        isActive
                          ? activeStyle
                          : 'bg-white/5 border border-white/10 text-slate-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-tech transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear Filters
                </button>
              )}
            </div>

            {/* Platform / Console Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pt-1 border-t border-white/5 scrollbar-none">
              <span className="shrink-0 text-xs font-tech text-slate-400 uppercase tracking-widest mr-1">System:</span>
              {platformTabs.map((tab) => {
                const isActive = selectedPlatform === tab.id;
                return tab.id === 'all' ? (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => { playBlip(580); setSelectedPlatform('all'); }}
                    className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-tech font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/20"
                  >
                    <span>{tab.label}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-slate-950/20 text-slate-950">
                      {tab.count}
                    </span>
                  </button>
                ) : (
                  <Link prefetch={false} key={tab.id} href={consolePath(tab.id)} className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-tech font-bold transition-all cursor-pointer flex items-center gap-1.5 ${isActive ? 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/20' : 'bg-white/5 border border-white/10 text-slate-300 hover:border-emerald-400/50 hover:text-white'}`}>
                    <span>{tab.label}</span><span className="text-[10px] px-1.5 py-0.2 rounded-md bg-white/10 text-slate-400">{tab.count}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.id;
                return tab.id === 'all' ? (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => { playBlip(560); setSelectedFilter('all'); }}
                    className="shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-bold tracking-wide transition-all cursor-pointer bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20"
                  >
                    {tab.label}
                  </button>
                ) : (
                  <Link prefetch={false} key={tab.id} href={genrePath(toSlug(tab.id))} className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-bold tracking-wide transition-all cursor-pointer ${isActive ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20' : 'bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-white'}`}>
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-tech text-slate-300">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                <select
                  value={sortBy}
                  onChange={(e) => { playBlip(500); setSortBy(e.target.value as typeof sortBy); }}
                  className="bg-transparent outline-none cursor-pointer text-white"
                >
                  <option value="popular" className="bg-slate-900">Most Popular</option>
                  <option value="rating" className="bg-slate-900">Highest Rated</option>
                  <option value="newest" className="bg-slate-900">Newest Drops</option>
                  <option value="title" className="bg-slate-900">Title (A-Z)</option>
                </select>
              </div>
              <span className="text-xs font-tech text-slate-400">
                <strong className="text-cyan-300">{filteredGames.length}</strong> {filteredGames.length === 1 ? 'game' : 'games'}
              </span>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none font-tech"
            />
          </div>
        </section>

        {/* Games Grid */}
        <section id="games-grid" className="scroll-mt-24">
          {filteredGames.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {paginatedGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    isFavorite={favorites.has(game.id)}
                    onToggleFavorite={toggleFavorite}
                    onBlip={playBlip}
                  />
                ))}
              </div>
              {totalPages > 1 && (
                <nav aria-label="Game pages" className="flex flex-wrap items-center justify-center gap-2 py-8">
                  <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-tech text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40">
                    Previous
                  </button>
                  {pageNumbers.map((page, index) => (
                    <React.Fragment key={page}>
                      {index > 0 && page - pageNumbers[index - 1] > 1 && <span className="px-1 text-slate-500" aria-hidden="true">…</span>}
                      <button type="button" onClick={() => goToPage(page)} aria-current={currentPage === page ? 'page' : undefined} aria-label={`Page ${page}`} className={`h-9 min-w-9 rounded-xl border px-3 text-xs font-tech font-bold transition ${currentPage === page ? 'border-cyan-300 bg-cyan-400 text-slate-950' : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'}`}>
                        {page}
                      </button>
                    </React.Fragment>
                  ))}
                  <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-tech text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40">
                    Next
                  </button>
                  <span className="ml-2 text-xs text-slate-500">Page {currentPage} of {totalPages}</span>
                </nav>
              )}
            </>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center p-6 rounded-3xl bg-[#090d1f]/60 border border-white/10">
              <Gamepad2 className="w-12 h-12 text-slate-600 mb-3" />
              <h3 className="font-display font-bold text-lg text-white mb-1">NO GAMES MATCH THAT FILTER</h3>
              <p className="text-xs text-slate-400 max-w-sm mb-5">Reset the filters to see all available arcade titles.</p>
              <button
                type="button"
                onClick={() => { playBlip(500); setSelectedFilter('all'); setSearchQuery(''); setFavoritesOnly(false); }}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-cyan-300 text-xs font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <nav aria-label="Browse games by category" className="relative z-10 mx-auto mb-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-3 font-display text-lg font-bold text-white">Browse Game Collections</h2>
        <div className="flex flex-wrap gap-2">
          {Array.from(new Set(games.map((game) => game.category))).map((category) => {
            return <Link prefetch={false} key={category} href={genrePath(toSlug(category))} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200">{category} Games</Link>;
          })}
          {platformTabs.filter((tab) => tab.id !== 'all' && tab.count > 0).map((tab) => (
            <Link prefetch={false} key={tab.id} href={consolePath(tab.id)} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200">{tab.label}</Link>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#05060c]/90 px-4 sm:px-8 py-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-tech">Cloudflare Pages Edge Network • Next.js Static Export</span>
          </div>
          <div className="font-tech">
            PLAYPAL ARCADE © {new Date().getFullYear()} • HTML5 &amp; Browser Gaming
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-950 to-slate-900 border border-cyan-400/50 text-cyan-200 text-xs font-tech font-bold shadow-2xl animate-bounce">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
