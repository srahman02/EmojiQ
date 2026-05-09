import { Server, Socket } from 'socket.io';
import {
  createRoom,
  joinRoom,
  removePlayer,
  startGame,
  submitGuess,
  endRound,
  nextRound,
  getRoom,
} from './gameEngine';
import { CreateRoomPayload, JoinRoomPayload, SubmitGuessPayload, RoomSnapshot, Player } from '../lib/types';

function toSnapshot(room: ReturnType<typeof getRoom>, hideAnswer = true): RoomSnapshot | null {
  if (!room) return null;
  return {
    code: room.code,
    host: room.host,
    players: room.players,
    settings: room.settings,
    state: room.state,
    currentRound: room.currentRound,
    currentPuzzle: room.currentPuzzle
      ? hideAnswer
        ? { id: room.currentPuzzle.id, emoji: room.currentPuzzle.emoji, category: room.currentPuzzle.category, hint: room.currentPuzzle.hint, difficulty: room.currentPuzzle.difficulty }
        : room.currentPuzzle
      : null,
    roundEndTime: room.roundEndTime,
  };
}

export function registerSocketHandlers(io: Server, socket: Socket) {
  // ── Create Room ─────────────────────────────────────────────────
  socket.on('create-room', ({ playerName, settings }: CreateRoomPayload) => {
    try {
      const room = createRoom(socket.id, playerName, settings);
      socket.join(room.code);
      socket.emit('room-created', { roomCode: room.code, player: room.players[socket.id] });
    } catch (e) {
      socket.emit('error', { message: 'Failed to create room' });
    }
  });

  // ── Join Room ────────────────────────────────────────────────────
  socket.on('join-room', ({ roomCode, playerName }: JoinRoomPayload) => {
    try {
      const result = joinRoom(roomCode, socket.id, playerName);
      if (!result) {
        socket.emit('error', { message: 'Room not found or game already started' });
        return;
      }
      socket.join(roomCode.toUpperCase());
      socket.emit('room-joined', { room: toSnapshot(result.room) });
      socket.to(roomCode.toUpperCase()).emit('player-joined', { player: result.player });
    } catch (e) {
      socket.emit('error', { message: 'Failed to join room' });
    }
  });

  // ── Start Game ───────────────────────────────────────────────────
  socket.on('start-game', ({ roomCode }: { roomCode: string }) => {
    const room = getRoom(roomCode);
    if (!room || room.host !== socket.id) {
      socket.emit('error', { message: 'Only the host can start the game' });
      return;
    }

    const result = startGame(roomCode);
    if (!result) {
      socket.emit('error', { message: 'Not enough puzzles for selected categories' });
      return;
    }

    io.to(roomCode).emit('game-started', {
      puzzle: { id: result.puzzle.id, emoji: result.puzzle.emoji, category: result.puzzle.category, hint: result.puzzle.hint },
      roundEndTime: result.room.roundEndTime,
      roundNumber: result.room.currentRound,
      totalRounds: result.room.settings.totalRounds,
      players: result.room.players,
    });

    scheduleRoundEnd(io, roomCode, result.room.settings.roundTime);
  });

  // ── Get Game State (called by game page on mount) ────────────────
  socket.on('get-game-state', ({ roomCode }: { roomCode: string }) => {
    const room = getRoom(roomCode);
    if (!room || !room.currentPuzzle) return;

    // Re-join the socket.io room in case the page re-mounted
    socket.join(roomCode);

    socket.emit('game-state', {
      puzzle: { id: room.currentPuzzle.id, emoji: room.currentPuzzle.emoji, category: room.currentPuzzle.category, hint: room.currentPuzzle.hint },
      roundEndTime: room.roundEndTime,
      roundNumber: room.currentRound,
      totalRounds: room.settings.totalRounds,
      players: room.players,
      state: room.state,
      answer: room.state === 'roundEnd' ? room.currentPuzzle.answer : undefined,
    });
  });

  // ── Submit Guess ─────────────────────────────────────────────────
  socket.on('submit-guess', ({ roomCode, guess }: SubmitGuessPayload) => {
    const result = submitGuess(roomCode, socket.id, guess);
    if (!result) return;

    const room = getRoom(roomCode);
    if (!room) return;

    // Tell everyone about the guess result (but NOT the correct answer if wrong)
    io.to(roomCode).emit('guess-result', {
      correct: result.correct,
      points: result.points,
      playerId: socket.id,
      playerName: room.players[socket.id]?.name,
      players: room.players,
    });

    if (result.correct && result.allGuessed) {
      triggerRoundEnd(io, roomCode);
    }
  });

  // ── Disconnect ───────────────────────────────────────────────────
  socket.on('disconnect', () => {
    const result = removePlayer(socket.id);
    if (!result) return;

    const room = getRoom(result.roomCode);
    io.to(result.roomCode).emit('player-left', {
      playerId: socket.id,
      newHost: result.wasHost ? room?.host : undefined,
      players: room?.players ?? {},
    });
  });
}

// ── Timer management ───────────────────────────────────────────────────────

const roundTimers = new Map<string, NodeJS.Timeout>();

function scheduleRoundEnd(io: Server, roomCode: string, roundTime: number) {
  clearRoomTimer(roomCode);
  const timer = setTimeout(() => triggerRoundEnd(io, roomCode), roundTime * 1000);
  roundTimers.set(roomCode, timer);
}

function clearRoomTimer(roomCode: string) {
  const t = roundTimers.get(roomCode);
  if (t) { clearTimeout(t); roundTimers.delete(roomCode); }
}

function triggerRoundEnd(io: Server, roomCode: string) {
  clearRoomTimer(roomCode);
  const room = endRound(roomCode);
  if (!room || !room.currentPuzzle) return;

  io.to(roomCode).emit('round-ended', {
    answer: room.currentPuzzle.answer,
    players: room.players,
    roundNumber: room.currentRound,
    totalRounds: room.settings.totalRounds,
  });

  // Auto-advance after 4 seconds
  setTimeout(() => {
    const result = nextRound(roomCode);
    if (result === 'gameOver') {
      const r = getRoom(roomCode);
      io.to(roomCode).emit('game-over', { players: r?.players ?? {} });
    } else if (result) {
      io.to(roomCode).emit('next-round', {
        puzzle: { id: result.puzzle.id, emoji: result.puzzle.emoji, category: result.puzzle.category, hint: result.puzzle.hint },
        roundEndTime: result.room.roundEndTime,
        roundNumber: result.room.currentRound,
        totalRounds: result.room.settings.totalRounds,
        players: result.room.players,
      });
      scheduleRoundEnd(io, roomCode, result.room.settings.roundTime);
    }
  }, 4000);
}
