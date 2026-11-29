import { GameItem } from '@/types/game';

export const INITIAL_GAMES: GameItem[] = [
  {
    id: 'rents-due-idle-billionaire',
    title: "Rent's Due: Idle Billionaire",
    creator: 'Degenerate Studio',
    engine: 'HTML5 Canvas',
    category: 'Idle / RPG',
    rating: 4.98,
    plays: 54120,
    isNew: true,
    has3DPreview: false,
    controls: 'Mouse Click / Tap • Buy Properties, Collect Rent, Scale Empire',
    thumb: '/games/rents-due-idle-billionaire.jpg',
    playableUrl: '/playable-games/rents-due-idle-billionaire/index.html',
    desc: "Start from poverty and rise to real-estate dominance. Slum-lord your way up through duplexes, luxury high-rises, and offshore trusts before rent day strikes.",
    scores: [
      { player: 'BaronVonRent', score: '$4.2B Net Worth' },
      { player: 'LandlordChad', score: '$1.8B Net Worth' },
      { player: 'SlumTycoon', score: '$850M Net Worth' },
    ],
  },
  {
    id: 'degenerate-coast-idle',
    title: 'Degenerate Coast Idle',
    creator: 'Degenerate Labs',
    engine: 'HTML5 Canvas',
    category: 'Idle / RPG',
    rating: 4.95,
    plays: 38240,
    isNew: true,
    has3DPreview: false,
    controls: 'Click & Tap • Inventory, Skills, Woodcutting, Fishing & Combat',
    thumb: '/games/pixel-dungeon-forge.jpg',
    playableUrl: '/playable-games/degenerate-coast-idle/index.html',
    desc: 'Retro Windows 98 aesthetic idle RPG. Level woodcutting, fishing, cooking, and combat skills along the coast while hoarding rare loot in your bank vault.',
    scores: [
      { player: 'IronIdler', score: 'Level 99 Total' },
      { player: 'RetroMax', score: 'Level 87 Total' },
      { player: 'ClickLord', score: 'Level 74 Total' },
    ],
  },
];
