'use client';

import React from 'react';

export const ArcadeTicker: React.FC = () => {
  return (
    <div className="relative z-40 bg-gradient-to-r from-cyan-950/90 via-[#0d1021]/95 to-fuchsia-950/90 border-b border-cyan-500/30 text-[11px] font-tech tracking-wider uppercase overflow-hidden">
      <div className="flex items-center">
        <div className="shrink-0 bg-cyan-400 text-slate-950 font-extrabold px-3 py-1.5 flex items-center gap-1.5 z-10 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
          LIVE ARCADE
        </div>
        <div className="overflow-hidden flex-1 py-1.5">
          <div className="animate-marquee text-cyan-200/90 font-semibold whitespace-nowrap">
            <span className="mx-6">🔥 <strong className="text-white">1,420+</strong> PLAYERS IN WEBGL &amp; CANVAS LOBBIES</span>
            <span className="mx-6">🏆 <strong className="text-amber-300">IRONIDLER</strong> MAXED LEVEL 99 IN DEGENERATE COAST IDLE</span>
            <span className="mx-6">⚡ NEW DROP: <strong className="text-fuchsia-300">NEON DRIFT 3D</strong> (60 FPS THREE.JS)</span>
            <span className="mx-6">🛡️ <strong className="text-emerald-300">CMDRNOVA</strong> REACHED WAVE 42 IN ORBITAL DEFENSE</span>
            <span className="mx-6">👑 <strong className="text-amber-300">VOXELKING</strong> SCORED 2,450 PTS IN NOOB&apos;S SAND ART 3D</span>
            <span className="mx-6">✨ REAL-TIME CLOUDFLARE EDGE HOSTING ACTIVATED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
