export interface EmojiPuzzle {
  id: string;
  emoji: string;
  answer: string;
  category: string;
  hint?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Player {
  id: string;
  name: string;
  score: number;
  hasGuessed: boolean;
  isHost: boolean;
  online: boolean;
}

export interface GameSettings {
  roundTime: number;
  totalRounds: number;
  categories: string[];
}

export type GameState = 'lobby' | 'playing' | 'roundEnd' | 'gameOver';

export interface Room {
  code: string;
  host: string;
  players: Record<string, Player>;
  settings: GameSettings;
  state: GameState;
  currentRound: number;
  currentPuzzle: EmojiPuzzle | null;
  roundEndTime: number | null;
  usedPuzzleIds: Set<string>;
}

// Serializable version (for sending over socket)
export interface RoomSnapshot {
  code: string;
  host: string;
  players: Record<string, Player>;
  settings: GameSettings;
  state: GameState;
  currentRound: number;
  currentPuzzle: Omit<EmojiPuzzle, 'answer'> & { answer?: string } | null;
  roundEndTime: number | null;
}

export interface GuessResult {
  correct: boolean;
  points: number;
  playerId: string;
  playerName: string;
}

// Socket event payloads
export interface CreateRoomPayload {
  playerName: string;
  settings: GameSettings;
}

export interface JoinRoomPayload {
  roomCode: string;
  playerName: string;
}

export interface SubmitGuessPayload {
  roomCode: string;
  guess: string;
}
