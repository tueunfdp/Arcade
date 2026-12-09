'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArcadeFooter } from '@/components/ArcadeFooter';
import { ArcadeHeader } from '@/components/ArcadeHeader';
import { ArcadeTicker } from '@/components/ArcadeTicker';
import { ThreeBackground } from '@/components/ThreeBackground';
import { useArcadeSFX } from '@/hooks/useArcadeSFX';

type CollectionArcadeContextValue = {
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  playBlip: (frequency?: number) => void;
};

const CollectionArcadeContext = createContext<CollectionArcadeContextValue | null>(null);

export function useCollectionArcade() {
  const context = useContext(CollectionArcadeContext);
  if (!context) throw new Error('useCollectionArcade must be used inside CollectionArcadeShell');
  return context;
}

export function CollectionArcadeShell({ children }: { children: ReactNode }) {
  const { enabled, toggleSound, playBlip } = useArcadeSFX();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('playforge_favorites');
      if (stored) setFavorites(new Set(JSON.parse(stored)));
    } catch {
      // Keep the saved count at zero when browser storage is unavailable.
    }
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFavorites(next);
    try {
      localStorage.setItem('playforge_favorites', JSON.stringify(Array.from(next)));
    } catch {
      // Favorites remain available for the current page session.
    }
  }, [favorites]);

  const contextValue = useMemo(() => ({ favorites, toggleFavorite, playBlip }), [favorites, toggleFavorite, playBlip]);

  const submitSearch = () => {
    const query = searchQuery.trim();
    if (!query) return;
    sessionStorage.setItem('playpal-pending-search', query);
    window.location.assign('/');
  };

  const showFavorites = () => {
    sessionStorage.setItem('playpal-show-favorites', '1');
    window.location.assign('/');
  };

  return (
    <CollectionArcadeContext.Provider value={contextValue}>
      <div className="relative min-h-screen flex flex-col">
        <ThreeBackground />
        <ArcadeTicker />
        <ArcadeHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} onSearchSubmit={submitSearch} onBrandClick={() => window.location.assign('/')} sfxEnabled={enabled} onToggleSound={toggleSound} favoritesCount={favorites.size} favoritesOnly={false} onToggleFavorites={showFavorites} onBlip={playBlip} />
        {children}
        <ArcadeFooter />
      </div>
    </CollectionArcadeContext.Provider>
  );
}
