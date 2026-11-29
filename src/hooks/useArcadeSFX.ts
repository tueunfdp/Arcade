'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

export function useArcadeSFX() {
  const [enabled, setEnabled] = useState<boolean>(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAudio = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioCtxRef.current = new AudioContextClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
  }, []);

  const playBlip = useCallback((freq = 540, dur = 0.05) => {
    if (!enabled) return;
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + dur);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch {
      // Audio playback errors silently handled
    }
  }, [enabled, initAudio]);

  const toggleSound = useCallback(() => {
    initAudio();
    setEnabled(prev => {
      const next = !prev;
      if (next) {
        setTimeout(() => playBlip(720, 0.05), 10);
      }
      return next;
    });
  }, [initAudio, playBlip]);

  return {
    enabled,
    toggleSound,
    playBlip,
  };
}
