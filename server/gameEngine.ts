import { Room, Player, GameSettings, EmojiPuzzle } from '../lib/types';
import { generateRoomCode, checkAnswer, calculateScore } from '../lib/utils';
import { getRandomPuzzle } from '../lib/gameData';
import { getDB } from './firebase-admin';

const rooms = new Map<string, Room>();

export function createRoom(socketId: string, playerName: string, settings: GameSettings): Room {
  const code = generateRoomCode();
  const host: Player = {
    id: socketId,
    name: playerName,
    score: 0,
    hasGuessed: false,
    isHost: true,
    online: true,
  };

  const room: Room = {
    code,
    host: socketId,
    players: { [socketId]: host },
    settings,
    state: 'lobby',
    currentRound: 0,
    currentPuzzle: null,
    roundEndTime: null,
    usedPuzzleIds: new Set(),
  };

  rooms.set(code, room);
  persistRoom(room);
  return room;
}

export function joinRoom(
  code: string,
  socketId: string,
  playerName: string
): { room: Room; player: Player } | null {
  const room = rooms.get(code.toUpperCase());
  if (!room || room.state !== 'lobby') return null;

  const player: Player = {
    id: socketId,
    name: playerName,
    score: 0,
    hasGuessed: false,
    isHost: false,
    online: true,
  };

  room.players[socketId] = player;
  persistRoom(room);
  return { room, player };
}

export function removePlayer(socketId: string): { roomCode: string; wasHost: boolean } | null {
  for (const [code, room] of rooms) {
    if (room.players[socketId]) {
      const wasHost = room.host === socketId;
      delete room.players[socketId];

      if (Object.keys(room.players).length === 0) {
        rooms.delete(code);
        return { roomCode: code, wasHost };
      }

      // Transfer host if needed
      if (wasHost) {
        const newHostId = Object.keys(room.players)[0];
        room.players[newHostId].isHost = true;
        room.host = newHostId;
      }

      persistRoom(room);
      return { roomCode: code, wasHost };
    }
  }
  return null;
}

export function startGame(code: string): { room: Room; puzzle: EmojiPuzzle } | null {
  const room = rooms.get(code);
  if (!room || room.state !== 'lobby') return null;

  const puzzle = getRandomPuzzle(room.settings.categories, room.usedPuzzleIds);
  if (!puzzle) return null;

  room.usedPuzzleIds.add(puzzle.id);
  room.currentRound = 1;
  room.currentPuzzle = puzzle;
  room.state = 'playing';
  room.roundEndTime = Date.now() + room.settings.roundTime * 1000;

  // Reset guesses
  for (const player of Object.values(room.players)) {
    player.hasGuessed = false;
  }

  persistRound(room, puzzle);
  return { room, puzzle };
}

export function submitGuess(
  code: string,
  socketId: string,
  guess: string
): { correct: boolean; points: number; allGuessed: boolean } | null {
  const room = rooms.get(code);
  if (!room || room.state !== 'playing' || !room.currentPuzzle) return null;

  const player = room.players[socketId];
  if (!player || player.hasGuessed) return null;

  const correct = checkAnswer(guess, room.currentPuzzle.answer);
  let points = 0;

  if (correct) {
    player.hasGuessed = true;
    const timeLeft = Math.max(0, Math.floor(((room.roundEndTime ?? Date.now()) - Date.now()) / 1000));
    const isFirst = Object.values(room.players).filter((p) => p.hasGuessed).length === 1;
    points = calculateScore(isFirst, timeLeft, room.settings.roundTime);
    player.score += points;
    persistRoom(room);
  }

  const allGuessed = Object.values(room.players).every((p) => p.hasGuessed);
  return { correct, points, allGuessed };
}

export function endRound(code: string): Room | null {
  const room = rooms.get(code);
  if (!room) return null;
  room.state = 'roundEnd';
  return room;
}

export function nextRound(code: string): { room: Room; puzzle: EmojiPuzzle } | 'gameOver' | null {
  const room = rooms.get(code);
  if (!room) return null;

  if (room.currentRound >= room.settings.totalRounds) {
    room.state = 'gameOver';
    persistFinalScores(room);
    return 'gameOver';
  }

  const puzzle = getRandomPuzzle(room.settings.categories, room.usedPuzzleIds);
  if (!puzzle) {
    room.state = 'gameOver';
    persistFinalScores(room);
    return 'gameOver';
  }

  room.usedPuzzleIds.add(puzzle.id);
  room.currentRound += 1;
  room.currentPuzzle = puzzle;
  room.state = 'playing';
  room.roundEndTime = Date.now() + room.settings.roundTime * 1000;

  for (const player of Object.values(room.players)) {
    player.hasGuessed = false;
  }

  persistRound(room, puzzle);
  return { room, puzzle };
}

export function getRoom(code: string): Room | undefined {
  return rooms.get(code);
}

// ── Firebase persistence helpers ───────────────────────────────────────────

function persistRoom(room: Room) {
  const db = getDB();
  if (!db) return;
  const players: Record<string, object> = {};
  for (const [id, p] of Object.entries(room.players)) {
    players[id] = { name: p.name, score: p.score, isHost: p.isHost, online: p.online };
  }
  db.ref(`rooms/${room.code}`).update({
    state: room.state,
    settings: room.settings,
    currentRound: room.currentRound,
    players,
  }).catch(console.error);
}

function persistRound(room: Room, puzzle: EmojiPuzzle) {
  const db = getDB();
  if (!db) return;
  db.ref(`rooms/${room.code}/history/round_${room.currentRound}`).set({
    puzzle: { id: puzzle.id, emoji: puzzle.emoji, category: puzzle.category, answer: puzzle.answer },
    roundEndTime: room.roundEndTime,
  }).catch(console.error);
}

function persistFinalScores(room: Room) {
  const db = getDB();
  if (!db) return;
  const scores: Record<string, { name: string; score: number }> = {};
  for (const [id, p] of Object.entries(room.players)) {
    scores[id] = { name: p.name, score: p.score };
  }
  db.ref(`rooms/${room.code}`).update({ state: 'gameOver', finalScores: scores }).catch(console.error);
}
