'use client';

import Image from 'next/image';
import { Heart, Search, Volume2, VolumeX } from 'lucide-react';

export function ArcadeHeader({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onBrandClick,
  sfxEnabled,
  onToggleSound,
  favoritesCount,
  favoritesOnly,
  onToggleFavorites,
  onBlip,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: () => void;
  onBrandClick?: () => void;
  sfxEnabled: boolean;
  onToggleSound: () => void;
  favoritesCount: number;
  favoritesOnly: boolean;
  onToggleFavorites: () => void;
  onBlip: (frequency?: number) => void;
}) {
  return (
    <header className="relative z-30 sticky top-0 bg-[#05060c]/85 backdrop-blur-xl border-b border-cyan-500/20 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={() => { onBlip(700); if (onBrandClick) onBrandClick(); else window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="flex items-center gap-3 cursor-pointer group select-none text-left"
        aria-label="PlayPal Arcade home"
      >
        <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-cyan-400/30 p-1 shadow-lg shadow-cyan-500/20 flex items-center justify-center overflow-hidden">
          <Image src="/playpal-logo.png" alt="PlayPal" width={40} height={40} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
        </div>
        <div>
          <span className="font-display font-extrabold text-xl tracking-wide text-white flex items-center gap-2">
            <span>Play<span className="text-cyan-400">Pal</span></span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 font-tech">ARCADE</span>
          </span>
          <span className="text-[10px] font-tech text-slate-400 tracking-widest uppercase">CYBERNETIC HTML5 ARCADE</span>
        </div>
      </button>

      <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
        <input
          type="search"
          placeholder="Search games, creators..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') onSearchSubmit?.(); }}
          aria-label="Search games and creators"
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white text-xs outline-none transition-all placeholder:text-slate-500 font-tech"
        />
      </div>

      <div className="flex items-center gap-2.5">
        <button type="button" onClick={onToggleSound} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center gap-2 text-xs font-tech transition-colors cursor-pointer">
          {sfxEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          <span className="hidden sm:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          <span className={`w-2 h-2 rounded-full ${sfxEnabled ? 'bg-emerald-400' : 'bg-slate-600'}`} />
        </button>
        <button
          type="button"
          onClick={() => { onBlip(520); onToggleFavorites(); }}
          className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-tech transition-colors cursor-pointer ${favoritesOnly ? 'bg-rose-500/20 border-rose-400 text-rose-300' : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50'}`}
        >
          <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-current text-rose-400' : ''}`} />
          <span className="hidden sm:inline">SAVED</span>
          <span className="px-1.5 rounded-full bg-black/50 text-[10px] font-bold">{favoritesCount}</span>
        </button>
      </div>
    </header>
  );
}
