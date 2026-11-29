'use client';

import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { GameItem } from '@/types/game';

interface SubmitGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newGame: GameItem) => void;
  onBlip: (freq?: number) => void;
}

export const SubmitGameModal: React.FC<SubmitGameModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  onBlip,
}) => {
  const [title, setTitle] = useState('');
  const [engine, setEngine] = useState<'Three.js' | 'HTML5 Canvas' | 'WebGL' | 'Phaser'>('Three.js');
  const [category, setCategory] = useState<'Puzzle' | 'Racing' | 'Strategy' | 'Action' | 'Idle / RPG' | 'Arcade'>('Arcade');
  const [desc, setDesc] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;

    onBlip(780);
    const newGame: GameItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      creator: 'You',
      engine,
      category,
      rating: 5.0,
      plays: 1,
      isNew: true,
      has3DPreview: false,
      controls: 'Keyboard & Mouse / Touch',
      thumb: '/games/neon-drift-3d.jpg',
      desc: desc.trim(),
      scores: [{ player: 'You', score: '1,000 pts' }],
    };

    onSubmit(newGame);
    setTitle('');
    setDesc('');
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onBlip(440);
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-fadeIn"
    >
      <div className="relative w-full max-w-lg bg-[#0a0d1c] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/50">
        <button
          type="button"
          onClick={() => {
            onBlip(440);
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-display font-extrabold text-2xl text-white mb-2">
          DEPLOY YOUR GAME
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Submit your HTML5 Canvas or Three.js build to the PlayForge Cloudflare network.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-tech font-bold text-slate-300 uppercase mb-1">
              Game Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Cyber Rush 2099"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0e1329] border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-tech font-bold text-slate-300 uppercase mb-1">
                Engine
              </label>
              <select
                value={engine}
                onChange={(e) => setEngine(e.target.value as unknown as typeof engine)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#0e1329] border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-colors"
              >
                <option value="Three.js">Three.js</option>
                <option value="HTML5 Canvas">HTML5 Canvas</option>
                <option value="WebGL">WebGL</option>
                <option value="Phaser">Phaser</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-tech font-bold text-slate-300 uppercase mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as unknown as typeof category)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#0e1329] border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-colors"
              >
                <option value="Arcade">Arcade</option>
                <option value="Puzzle">Puzzle</option>
                <option value="Racing">Racing</option>
                <option value="Strategy">Strategy</option>
                <option value="Action">Action</option>
                <option value="Idle / RPG">Idle / RPG</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-tech font-bold text-slate-300 uppercase mb-1">
              Game Description &amp; Instructions
            </label>
            <textarea
              required
              rows={3}
              placeholder="Brief overview of gameplay mechanics and goals..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0e1329] border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 text-slate-950 font-display font-extrabold text-sm uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            Publish to Live Lobby
          </button>
        </form>
      </div>
    </div>
  );
};
