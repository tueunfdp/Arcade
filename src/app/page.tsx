'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import {
  Gamepad2,
  Volume2,
  VolumeX,
  Heart,
  PlusCircle,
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
import { TheaterModal } from '@/components/TheaterModal';
import { SubmitGameModal } from '@/components/SubmitGameModal';

export default function ArcadePortalPage() {
  const { enabled: sfxEnabled, toggleSound, playBlip } = useArcadeSFX();

  const [games, setGames] = useState<GameItem[]>(INITIAL_GAMES);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest' | 'title'>('popular');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Modals & Active Game
  const [activeGame, setActiveGame] = useState<GameItem | null>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load favorites from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('playforge_favorites');
        if (stored) {
          setFavorites(new Set(JSON.parse(stored)));
        }
      } catch {
        // localStorage parse error ignored
      }
    }
  }, []);

  const saveFavorites = (newFavs: Set<string>) => {
    setFavorites(newFavs);
    if (typeof window !== 'undefined') {
      localStorage.setItem('playforge_favorites', JSON.stringify(Array.from(newFavs)));
    }
  };

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    saveFavorites(next);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2800);
  };

  // Filter & Sort Logic
  const filteredGames = useMemo(() => {
    let list = games.filter((g) => {
      // Category filter
      if (selectedFilter === 'three') {
        if (g.engine !== 'Three.js') return false;
      } else if (selectedFilter === 'canvas') {
        if (g.engine !== 'HTML5 Canvas') return false;
      } else if (selectedFilter !== 'all') {
        if (g.category.toLowerCase() !== selectedFilter.toLowerCase()) return false;
      }

      // Favorites filter
      if (favoritesOnly && !favorites.has(g.id)) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = g.title.toLowerCase().includes(q);
        const matchesDesc = g.desc.toLowerCase().includes(q);
        const matchesCreator = g.creator.toLowerCase().includes(q);
        const matchesCategory = g.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCreator && !matchesCategory) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    list = [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return b.plays - a.plays;
    });

    return list;
  }, [games, selectedFilter, favoritesOnly, favorites, searchQuery, sortBy]);

  const heroGame = games.find((g) => g.id === 'noob-sand-art-3d') || games[0];

  const handleDeployGame = (newGame: GameItem) => {
    setGames((prev) => [newGame, ...prev]);
    showToast(`"${newGame.title}" published to live arcade!`);
  };

  const filterTabs = [
    { id: 'all', label: 'ALL GAMES' },
    { id: 'three', label: 'THREE.JS 3D' },
    { id: 'canvas', label: 'HTML5 CANVAS' },
    { id: 'Idle / RPG', label: 'IDLE / RPG' },
    { id: 'Puzzle', label: 'PUZZLE' },
    { id: 'Racing', label: 'RACING' },
    { id: 'Strategy', label: 'STRATEGY' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Three.js Interactive Background */}
      <ThreeBackground />

      {/* Live Marquee Ticker */}
      <ArcadeTicker />

      {/* Main Navigation Header */}
      <header className="relative z-30 sticky top-0 bg-[#05060c]/85 backdrop-blur-xl border-b border-cyan-500/20 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand */}
        <div
          onClick={() => {
            playBlip(700);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-fuchsia-500 p-0.5 shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-400/50 transition-shadow">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-wider text-white flex items-center gap-1">
              PLAY<span className="text-cyan-400">FORGE</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 font-tech">
                CF NEXT.JS
              </span>
            </span>
            <span className="text-[10px] font-tech text-slate-400 block tracking-widest uppercase">
              CYBERNETIC HTML5 ARCADE
            </span>
          </div>
        </div>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search WebGL games, creators, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:bg-white/10 text-white text-xs outline-none transition-all placeholder:text-slate-500 font-tech"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* SFX Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            title={sfxEnabled ? 'Mute SFX' : 'Enable SFX'}
            className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center gap-2 text-xs font-tech transition-colors cursor-pointer"
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
            <span className={`w-2 h-2 rounded-full ${sfxEnabled ? 'bg-emerald-400' : 'bg-slate-600'}`} />
          </button>

          {/* Favorites Filter Button */}
          <button
            type="button"
            onClick={() => {
              playBlip(520);
              setFavoritesOnly(!favoritesOnly);
            }}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-tech transition-colors cursor-pointer ${
              favoritesOnly
                ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-current text-rose-400' : ''}`} />
            <span className="hidden sm:inline">SAVED</span>
            <span className="px-1.5 py-0.2 rounded-full bg-black/50 text-[10px] font-bold">
              {favorites.size}
            </span>
          </button>

          {/* Submit / Deploy Button */}
          <button
            type="button"
            onClick={() => {
              playBlip(620);
              setIsSubmitOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-display font-extrabold text-xs tracking-wider flex items-center gap-1.5 shadow-lg shadow-cyan-400/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden xs:inline">DEPLOY</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
        {/* Hero Showcase Banner */}
        {heroGame && (
          <section className="relative rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-br from-[#0c1228]/95 via-[#070914]/95 to-fuchsia-950/40 p-6 sm:p-10 shadow-2xl shadow-cyan-950/40 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-400 text-slate-950 text-xs font-display font-extrabold tracking-wider uppercase flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  FEATURED SPOTLIGHT
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-tech">
                  {heroGame.engine}
                </span>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-wide leading-tight">
                {heroGame.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {heroGame.desc}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playBlip(700);
                    setActiveGame(heroGame);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-display font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Gamepad2 className="w-5 h-5" />
                  LAUNCH THEATER NOW
                </button>

                {heroGame.has3DPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      playBlip(600);
                      setActiveGame(heroGame);
                    }}
                    className="px-5 py-3 rounded-xl bg-white/5 border border-white/15 hover:border-cyan-400 text-cyan-300 font-display font-bold text-sm tracking-wide hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    INTERACTIVE 3D PREVIEW
                  </button>
                )}
              </div>
            </div>

            <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl shrink-0 group">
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
                  ★ {heroGame.rating.toFixed(1)} / 5.0
                </span>
                <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-cyan-300">
                  {heroGame.plays.toLocaleString()} plays
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Filter Bar & Controls */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playBlip(560);
                      setSelectedFilter(tab.id);
                    }}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-bold tracking-wide transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-lg shadow-cyan-400/20'
                        : 'bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Sorting & Stats */}
            <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-tech text-slate-300">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    playBlip(500);
                    setSortBy(e.target.value as typeof sortBy);
                  }}
                  className="bg-transparent outline-none cursor-pointer text-white"
                >
                  <option value="popular" className="bg-slate-900">Most Popular</option>
                  <option value="rating" className="bg-slate-900">Highest Rated</option>
                  <option value="newest" className="bg-slate-900">Newest Drops</option>
                  <option value="title" className="bg-slate-900">Title (A-Z)</option>
                </select>
              </div>

              <span className="text-xs font-tech text-slate-400">
                Showing <strong className="text-cyan-300 font-bold">{filteredGames.length}</strong>{' '}
                {filteredGames.length === 1 ? 'game' : 'games'}
              </span>
            </div>
          </div>

          {/* Mobile Search Input */}
          <div className="md:hidden relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search WebGL games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none font-tech"
            />
          </div>
        </section>

        {/* Games Grid */}
        <section>
          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  isFavorite={favorites.has(game.id)}
                  onToggleFavorite={toggleFavorite}
                  onLaunch={(g) => setActiveGame(g)}
                  onBlip={playBlip}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center p-6 rounded-3xl bg-[#090d1f]/60 border border-white/10">
              <Gamepad2 className="w-12 h-12 text-slate-600 mb-3" />
              <h3 className="font-display font-bold text-lg text-white mb-1">
                NO GAMES MATCH THAT FILTER
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mb-5">
                Try loosening your search terms or resetting the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  playBlip(500);
                  setSelectedFilter('all');
                  setSearchQuery('');
                  setFavoritesOnly(false);
                }}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-cyan-300 text-xs font-display font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#05060c]/90 px-4 sm:px-8 py-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-tech">
              Cloudflare Pages Edge Network • Next.js Static Export Active
            </span>
          </div>

          <div className="font-tech text-center sm:text-right">
            PLAYFORGE ARCADE &copy; {new Date().getFullYear()} • High-Speed WebGL &amp; Three.js
          </div>
        </div>
      </footer>

      {/* Theater Modal */}
      <TheaterModal
        game={activeGame}
        isOpen={Boolean(activeGame)}
        isFavorite={Boolean(activeGame && favorites.has(activeGame.id))}
        onClose={() => setActiveGame(null)}
        onToggleFavorite={toggleFavorite}
        onShowToast={showToast}
        onBlip={playBlip}
      />

      {/* Submit Game Modal */}
      <SubmitGameModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmit={handleDeployGame}
        onBlip={playBlip}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-950 to-slate-900 border border-cyan-400/50 text-cyan-200 text-xs font-tech font-bold shadow-2xl shadow-cyan-500/20 animate-bounce">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
