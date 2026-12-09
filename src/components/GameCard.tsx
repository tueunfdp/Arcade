'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Play } from 'lucide-react';
import type { GameItem } from '@/types/game';
import { consolePath, genrePath, platformSlugForGame, toSlug } from '@/data/collections';

export type GameCardGame = Pick<GameItem, 'id' | 'title' | 'creator' | 'engine' | 'category' | 'rating' | 'plays' | 'isNew' | 'thumb' | 'desc' | 'playableUrl'>;

interface GameCardProps {
  game: GameCardGame;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBlip: (freq?: number) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  isFavorite,
  onToggleFavorite,
  onBlip,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<string>('');
  const [sheenPos, setSheenPos] = useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 8;
    setTransformStyle(`perspective(600px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
    setSheenPos({ x: Math.round(x * 100), y: Math.round(y * 100) });
  };

  const handlePointerLeave = () => {
    setTransformStyle('perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSheenPos(null);
  };

  const isThree = game.engine === 'Three.js';
  const eng = (game.engine || '').toLowerCase();
  const url = (game.playableUrl || '').toLowerCase();
  let platformLabel = isThree ? '3D HTML5' : 'HTML5';
  let badgeColor = isThree ? 'border-cyan-400/50 text-cyan-300' : 'border-amber-400/50 text-amber-300';

  if (eng.includes('(nes)') || url.includes('core=nes')) {
    platformLabel = 'NES';
    badgeColor = 'border-rose-400/60 text-rose-300';
  } else if (eng.includes('(snes)') || url.includes('core=snes')) {
    platformLabel = 'SNES';
    badgeColor = 'border-orange-400/60 text-orange-300';
  } else if (eng.includes('(gbc)') || url.includes('core=gbc')) {
    platformLabel = 'GBC';
    badgeColor = 'border-purple-400/60 text-purple-300';
  } else if (eng.includes('(gba)') || url.includes('core=gba')) {
    platformLabel = 'GBA';
    badgeColor = 'border-indigo-400/60 text-indigo-300';
  } else if (eng.includes('(n64)') || url.includes('core=n64')) {
    platformLabel = 'N64';
    badgeColor = 'border-emerald-400/60 text-emerald-300';
  } else if (eng.includes('(nds)') || url.includes('core=nds')) {
    platformLabel = 'NDS';
    badgeColor = 'border-sky-400/60 text-sky-300';
  } else if (eng.includes('(ps1)') || eng.includes('(psx)') || url.includes('core=psx')) {
    platformLabel = 'PS1';
    badgeColor = 'border-blue-400/60 text-blue-300';
  } else if (eng.includes('flash') || eng.includes('ruffle') || url.includes('/flash/')) {
    platformLabel = 'FLASH';
    badgeColor = 'border-orange-400/60 text-orange-300';
  }

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transition: transformStyle ? 'transform 0.12s ease-out' : 'transform 0.3s ease',
      }}
      className="group relative bg-[#0b0e1d]/90 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 rounded-2xl overflow-hidden flex flex-col shadow-lg hover:shadow-cyan-500/20"
    >
      {/* Holo Sheen */}
      {sheenPos && (
        <div
          className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255, 255, 255, 0.18), transparent 55%)`,
          }}
        />
      )}

      {/* Thumbnail */}
      <Link
        prefetch={false}
        href={`/game/${game.id}/`}
        onClick={() => onBlip(640)}
        className="relative aspect-[16/10] overflow-hidden bg-slate-950 cursor-pointer block"
      >
        <Image
          src={game.thumb}
          alt={game.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          decoding="async"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e1d] via-transparent to-transparent opacity-90" />

        {/* Engine & NEW badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
          <span
            className={`px-2.5 py-0.5 rounded-md bg-black/80 backdrop-blur-md border ${badgeColor} text-[11px] font-tech font-bold`}
          >
            {platformLabel}
          </span>
          {game.isNew && (
            <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 text-[11px] font-display font-bold">
              NEW
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onBlip(isFavorite ? 480 : 700);
            onToggleFavorite(game.id);
          }}
          aria-label={isFavorite ? 'Remove from saved' : 'Save game'}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/75 backdrop-blur-md border border-white/15 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'text-rose-400 fill-rose-400' : 'text-slate-400'}`} />
        </button>

        {/* Play Now Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
          <span className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-display font-bold text-xs tracking-wider shadow-2xl flex items-center gap-1.5">
            <Play className="w-4 h-4 fill-current" />
            PLAY NOW
          </span>
        </div>
      </Link>

      {/* Card Info */}
      <div className="p-3 flex-1 flex flex-col justify-between gap-2 relative z-20">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              prefetch={false}
              href={`/game/${game.id}/`}
              onClick={() => onBlip(640)}
              className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors cursor-pointer hover:text-cyan-300"
            >
              {game.title}
            </Link>
            <span className="text-xs font-tech font-bold text-amber-300 shrink-0">
              ★ {game.rating.toFixed(1)}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            <Link prefetch={false} href={genrePath(toSlug(game.category))} onClick={() => onBlip(560)} className="hover:text-cyan-300">{game.category}</Link> • by {game.creator}
          </p>
          <Link prefetch={false} href={consolePath(platformSlugForGame(game))} onClick={() => onBlip(560)} className="mt-1 inline-block text-[11px] font-tech text-cyan-400 hover:text-cyan-200">
            Browse {platformLabel} games →
          </Link>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {game.desc}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-xs text-slate-400">
          <span className="font-tech">{game.plays.toLocaleString()} plays</span>
          <Link
            prefetch={false}
            href={`/game/${game.id}/`}
            onClick={() => onBlip(640)}
            className="font-display font-bold text-cyan-400 hover:text-fuchsia-300 tracking-wide cursor-pointer flex items-center gap-1 transition-colors"
          >
            PLAY NOW →
          </Link>
        </div>
      </div>
    </article>
  );
};
