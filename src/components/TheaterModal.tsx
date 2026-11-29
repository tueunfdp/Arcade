'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { X, Maximize, Share2, Heart, Trophy, Gamepad2 } from 'lucide-react';
import { GameItem } from '@/types/game';

interface TheaterModalProps {
  game: GameItem | null;
  isOpen: boolean;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onShowToast: (msg: string) => void;
  onBlip: (freq?: number) => void;
}

export const TheaterModal: React.FC<TheaterModalProps> = ({
  game,
  isOpen,
  isFavorite,
  onClose,
  onToggleFavorite,
  onShowToast,
  onBlip,
}) => {
  const threeContainerRef = useRef<HTMLDivElement | null>(null);
  const theaterStageRef = useRef<HTMLDivElement | null>(null);
  const [isPlayingLocal, setIsPlayingLocal] = useState<boolean>(false);

  useEffect(() => {
    setIsPlayingLocal(Boolean(game?.playableUrl));
  }, [game]);

  // Three.js 3D Preview (for games like Noob's Sand Art 3D)
  useEffect(() => {
    if (!isOpen || !game?.has3DPreview || isPlayingLocal) return;
    const container = threeContainerRef.current;
    if (!container) return;

    container.innerHTML = '';
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4, 5, 7);
    camera.lookAt(0, 0.8, 0);

    const ambLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambLight);
    const dirLight = new THREE.DirectionalLight(0x22d3ee, 1.2);
    dirLight.position.set(5, 10, 4);
    scene.add(dirLight);

    const group = new THREE.Group();
    scene.add(group);

    // Wooden Tray
    const trayGeo = new THREE.BoxGeometry(4.2, 0.25, 4.2);
    const trayMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.6 });
    const tray = new THREE.Mesh(trayGeo, trayMat);
    tray.position.y = 0;
    group.add(tray);

    // Sand Mosaic Grid
    const colors = [0x22d3ee, 0xf43f5e, 0xfacc15, 0x10b981, 0xa855f7, 0xffffff];
    for (let x = -1.6; x <= 1.6; x += 0.45) {
      for (let z = -1.6; z <= 1.6; z += 0.45) {
        const h = 0.2 + Math.random() * 0.45;
        const bGeo = new THREE.BoxGeometry(0.38, h, 0.38);
        const col = colors[Math.floor(Math.random() * colors.length)];
        const bMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 });
        const block = new THREE.Mesh(bGeo, bMat);
        block.position.set(x, h / 2 + 0.12, z);
        group.add(block);
      }
    }

    // Noob character avatar
    const noob = new THREE.Group();
    const legs = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x16a34a })
    );
    legs.position.y = 0.2;
    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.55, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6 })
    );
    torso.position.y = 0.65;
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.48, 0.48),
      new THREE.MeshStandardMaterial({ color: 0xfacc15 })
    );
    head.position.y = 1.25;
    noob.add(legs, torso, head);
    noob.position.set(-1.7, 0.15, 1.5);
    group.add(noob);

    let isDragging = false;
    let lastX = 0;

    const handlePointerDown = (e: MouseEvent) => {
      isDragging = true;
      lastX = e.clientX;
    };
    const handlePointerUp = () => {
      isDragging = false;
    };
    const handlePointerMove = (e: MouseEvent) => {
      if (isDragging) {
        group.rotation.y += (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
      }
    };

    const canvasEl = renderer.domElement;
    canvasEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    canvasEl.addEventListener('pointermove', handlePointerMove);

    let animId: number;
    const tick = () => {
      if (!isDragging) {
        group.rotation.y += 0.006;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      canvasEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      canvasEl.removeEventListener('pointermove', handlePointerMove);
      renderer.dispose();
      trayGeo.dispose();
    };
  }, [isOpen, game, isPlayingLocal]);

  if (!isOpen || !game) return null;

  const handleFullscreen = () => {
    onBlip(600);
    if (theaterStageRef.current) {
      if (theaterStageRef.current.requestFullscreen) {
        theaterStageRef.current.requestFullscreen().catch(() => {
          onShowToast('Fullscreen mode ready');
        });
      } else {
        onShowToast('Fullscreen supported in desktop browser');
      }
    }
  };

  const handleShare = () => {
    onBlip(620);
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => onShowToast('Game link copied to clipboard!'))
        .catch(() => onShowToast('Ready to share game link!'));
    } else {
      onShowToast('Ready to share game link!');
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onBlip(440);
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl animate-fadeIn"
    >
      <div className="relative w-full max-w-5xl bg-[#080b16] border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/60 flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white truncate">
              {game.title}
            </h2>
            <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-tech font-bold uppercase">
              {game.engine}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              title="Share Game"
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              title="Fullscreen"
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Maximize className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onBlip(440);
                onClose();
              }}
              title="Close Theater"
              className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-300 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Stage Viewport */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div
              ref={theaterStageRef}
              className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shadow-inner flex items-center justify-center group"
            >
              {isPlayingLocal && game.playableUrl ? (
                <iframe
                  src={game.playableUrl}
                  title={game.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : game.has3DPreview ? (
                <div
                  ref={threeContainerRef}
                  className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
                />
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={game.thumb}
                    alt={game.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col items-center justify-end p-6 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        onBlip(750);
                        onShowToast('Launching game sandbox stream...');
                      }}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-display font-bold text-sm tracking-wide shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Gamepad2 className="w-5 h-5" />
                      START SANDBOX SESSION
                    </button>
                  </div>
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-cyan-400/30 text-xs font-tech text-cyan-200 pointer-events-none">
                {isPlayingLocal
                  ? 'Active Local Sandbox Instance'
                  : game.has3DPreview
                  ? 'Interactive Three.js Preview • Drag to rotate'
                  : `Sandboxed ${game.engine} Slot • Ready`}
              </div>
            </div>

            {/* Quick Actions Under Stage */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  onBlip(isFavorite ? 480 : 720);
                  onToggleFavorite(game.id);
                  onShowToast(isFavorite ? 'Removed from saved games' : 'Saved to favorites ♥');
                }}
                className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-display font-bold transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Saved to Favorites ♥' : 'Save to Favorites'}
              </button>

              <div className="text-slate-400 font-tech">
                Plays:{' '}
                <strong className="text-cyan-300 font-bold">
                  {game.plays.toLocaleString()}
                </strong>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Meta & Leaderboard */}
          <div className="flex flex-col gap-5">
            {/* Description & Controls */}
            <div className="p-4 rounded-2xl bg-[#0d1224] border border-white/10 flex flex-col gap-3">
              <h3 className="font-display font-bold text-sm tracking-wider uppercase text-cyan-300">
                Mission Briefing
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{game.desc}</p>

              <div className="pt-2 border-t border-white/10">
                <span className="text-[11px] font-tech uppercase text-slate-400 block mb-1">
                  Controls Scheme
                </span>
                <p className="text-xs text-amber-300 font-semibold">{game.controls}</p>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="p-4 rounded-2xl bg-[#0d1224] border border-white/10 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-amber-400 font-display font-bold text-sm tracking-wider uppercase">
                <Trophy className="w-4 h-4" />
                Live Leaderboard
              </div>
              <ul className="text-xs divide-y divide-white/10">
                {game.scores.map((s, idx) => (
                  <li key={idx} className="py-2 flex items-center justify-between">
                    <span className="text-slate-200">
                      <strong className="text-cyan-400 mr-2">#{idx + 1}</strong>
                      {s.player}
                    </span>
                    <span className="font-tech font-bold text-amber-300 tabular-nums">
                      {s.score}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
