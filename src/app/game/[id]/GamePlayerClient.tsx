'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  RotateCw,
  ExternalLink,
  Share2,
  Trophy,
  Gamepad2,
  Volume2,
  VolumeX,
  Sparkles,
} from 'lucide-react';
import { GameItem } from '@/types/game';
import { useArcadeSFX } from '@/hooks/useArcadeSFX';

interface GamePlayerClientProps {
  game: GameItem;
  allGames: GameItem[];
}

export const GamePlayerClient: React.FC<GamePlayerClientProps> = ({ game, allGames }) => {
  const { enabled: sfxEnabled, toggleSound, playBlip } = useArcadeSFX();
  const gameContainerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleStartGame = () => {
    playBlip(680);
    if (typeof document !== 'undefined' && !document.getElementById('monetag-zone-12407273')) {
      const s = document.createElement('script');
      s.id = 'monetag-zone-12407273';
      s.dataset.zone = '12407273';
      s.src = 'https://al5sm.com/tag.min.js';
      (document.body || document.documentElement).appendChild(s);
    }
    setHasStarted(true);
  };

  // Track fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2800);
  };

  const toggleFullscreen = () => {
    playBlip(660);
    const elem = gameContainerRef.current;
    if (!elem) return;

    if (!document.fullscreenElement) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(() => showToast('Fullscreen failed to engage'));
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleReload = () => {
    playBlip(540);
    setIframeKey((prev) => prev + 1);
    showToast('Game reloaded');
  };

  const handleShare = () => {
    playBlip(620);
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => showToast('Game URL copied to clipboard!'))
        .catch(() => showToast('Game URL ready to share!'));
    } else {
      showToast('Game URL ready to share!');
    }
  };

  const otherGames = allGames.filter((g) => g.id !== game.id);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#05060c] text-white">
      {/* Top Navbar */}
      <header className="relative z-30 sticky top-0 bg-[#05060c]/85 backdrop-blur-xl border-b border-cyan-500/20 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Back Link */}
        <Link
          href="/"
          onClick={() => playBlip(500)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-xs sm:text-sm font-display font-bold transition-all cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>ARCADE LOBBY</span>
        </Link>

        {/* Center Title Badge */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse hidden sm:inline-block" />
          <h1 className="font-display font-extrabold text-sm sm:text-base text-white truncate">
            {game.title}
          </h1>
          <span className="hidden md:inline px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-tech font-bold uppercase">
            {game.engine}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* SFX Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            title={sfxEnabled ? 'Mute SFX' : 'Enable SFX'}
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white flex items-center gap-2 text-xs font-tech transition-colors cursor-pointer"
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            title="Share Game"
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 flex flex-col gap-6">
        {/* Game Stage Container */}
        <div className="flex flex-col gap-2.5">
          {/* Top Control Bar of the Container */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#0c1124]/90 backdrop-blur-md border border-cyan-500/30 rounded-t-2xl text-xs font-tech">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-bold uppercase tracking-wider">
                {game.title} &bull; Sandboxed Session
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReload}
                title="Reload Game Instance"
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Restart</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="px-3 py-1 rounded-lg bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-display font-extrabold flex items-center gap-1.5 shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>EXIT FULLSCREEN</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>FULLSCREEN</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* The Dedicated Game Iframe Container */}
          <div
            ref={gameContainerRef}
            className={`relative w-full bg-slate-950 border border-cyan-500/40 rounded-b-2xl overflow-hidden shadow-2xl shadow-cyan-950/60 ${
              isFullscreen ? 'fixed inset-0 z-50 rounded-none border-0' : 'h-[68vh] min-h-[500px] max-h-[820px]'
            }`}
          >
            {isFullscreen && (
              <button
                type="button"
                onClick={toggleFullscreen}
                className="absolute top-4 right-4 z-50 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white hover:text-cyan-300 text-xs font-display font-bold flex items-center gap-1.5 shadow-xl transition-all cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" />
                Exit Fullscreen (Esc)
              </button>
            )}

            {game.playableUrl ? (
              hasStarted ? (
                <iframe
                  key={iframeKey}
                  ref={iframeRef}
                  src={game.playableUrl}
                  title={game.title}
                  onLoad={() => {
                    iframeRef.current?.focus();
                    iframeRef.current?.contentWindow?.focus();
                  }}
                  className="w-full h-full border-0 bg-transparent"
                  sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-downloads"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-950 overflow-hidden">
                  <Image
                    src={game.thumb}
                    alt={game.title}
                    fill
                    className="object-cover opacity-30 blur-sm scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/50" />
                  <div className="relative z-10 flex flex-col items-center text-center px-6 gap-4">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white drop-shadow-lg">
                      {game.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                      {game.engine} • {game.category}
                    </p>
                    <button
                      type="button"
                      onClick={handleStartGame}
                      className="mt-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-display font-extrabold text-lg tracking-wider shadow-xl shadow-cyan-400/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2.5"
                    >
                      <Gamepad2 className="w-6 h-6" />
                      PLAY
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-slate-950">
                <Gamepad2 className="w-16 h-16 text-cyan-400 mb-4 animate-pulse" />
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Launch Ready
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mb-4">
                  Game files ready in public directory.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Game Details, Controls & Leaderboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Details & Instructions */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1228]/80 backdrop-blur-md border border-white/10 flex flex-col gap-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <span className="text-xs font-tech text-cyan-400 font-bold uppercase tracking-wider block">
                    {game.category} &bull; by {game.creator}
                  </span>
                  <h2 className="font-display font-extrabold text-2xl text-white">
                    {game.title}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-tech">
                    ★ <strong className="text-amber-300 font-bold">{game.rating.toFixed(2)}</strong> / 5.0
                  </div>
                  <div className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-tech text-cyan-300">
                    {game.plays.toLocaleString()} plays
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-tech font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  About The Game
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {game.desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-cyan-400/20 flex flex-col gap-1.5">
                <span className="text-xs font-tech font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Gamepad2 className="w-4 h-4 text-cyan-400" />
                  Controls &amp; Interaction Guide
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-semibold font-tech">
                  {game.controls}
                </p>
              </div>
            </div>
          </div>

          {/* Right Col: Leaderboard & Next Games */}
          <div className="flex flex-col gap-5">
            {/* Live Leaderboard */}
            <div className="p-5 rounded-2xl bg-[#0c1228]/80 backdrop-blur-md border border-white/10 flex flex-col gap-3 shadow-xl">
              <div className="flex items-center gap-2 text-amber-400 font-display font-bold text-sm tracking-wider uppercase">
                <Trophy className="w-4 h-4" />
                Hall of Fame
              </div>
              <ul className="text-xs divide-y divide-white/10">
                {game.scores.map((s, idx) => (
                  <li key={idx} className="py-2.5 flex items-center justify-between">
                    <span className="text-slate-200">
                      <strong className="text-cyan-400 mr-2 font-display">#{idx + 1}</strong>
                      {s.player}
                    </span>
                    <span className="font-tech font-bold text-amber-300 tabular-nums">
                      {s.score}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Switch to Other Games */}
            {otherGames.length > 0 && (
              <div className="p-5 rounded-2xl bg-[#0c1228]/80 backdrop-blur-md border border-white/10 flex flex-col gap-3 shadow-xl">
                <div className="flex items-center gap-1.5 text-cyan-300 font-display font-bold text-sm tracking-wider uppercase">
                  <Sparkles className="w-4 h-4" />
                  Also In Arcade
                </div>
                {otherGames.map((og) => (
                  <Link
                    key={og.id}
                    href={`/game/${og.id}/`}
                    onClick={() => playBlip(560)}
                    className="group p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 flex items-center gap-3 transition-all cursor-pointer"
                  >
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10">
                      <Image
                        src={og.thumb}
                        alt={og.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-300 transition-colors truncate">
                        {og.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-tech truncate">
                        {og.category} &bull; {og.engine}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-950 to-slate-900 border border-cyan-400/50 text-cyan-200 text-xs font-tech font-bold shadow-2xl shadow-cyan-500/20 animate-bounce">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
