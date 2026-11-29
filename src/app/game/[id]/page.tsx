import { notFound } from 'next/navigation';
import { INITIAL_GAMES } from '@/data/games';
import { GamePlayerClient } from './GamePlayerClient';

export function generateStaticParams() {
  return INITIAL_GAMES.map((game) => ({
    id: game.id,
  }));
}

export default function GamePage({ params }: { params: { id: string } }) {
  const game = INITIAL_GAMES.find((g) => g.id === params.id);

  if (!game) {
    notFound();
  }

  return <GamePlayerClient game={game} allGames={INITIAL_GAMES} />;
}
