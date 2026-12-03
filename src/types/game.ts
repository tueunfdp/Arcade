export interface GameScore {
  player: string;
  score: string;
}

export interface GameItem {
  id: string;
  title: string;
  creator: string;
  engine: string;
  category: string;
  rating: number;
  plays: number;
  isNew?: boolean;
  addedAt?: string;
  has3DPreview?: boolean;
  controls: string;
  thumb: string;
  desc: string;
  scores: GameScore[];
  playableUrl?: string; // If set, loads directly in iframe
}
