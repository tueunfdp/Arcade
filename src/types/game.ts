export interface GameScore {
  player: string;
  score: string;
}

export interface GameItem {
  id: string;
  title: string;
  creator: string;
  engine: 'Three.js' | 'HTML5 Canvas' | 'WebGL' | 'Phaser';
  category: 'Puzzle' | 'Racing' | 'Strategy' | 'Action' | 'Idle / RPG' | 'Arcade';
  rating: number;
  plays: number;
  isNew?: boolean;
  has3DPreview?: boolean;
  controls: string;
  thumb: string;
  desc: string;
  scores: GameScore[];
  playableUrl?: string; // If set, loads directly in iframe
}
