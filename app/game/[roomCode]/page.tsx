'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSocket } from '../../../lib/socket-client';
import { Player } from '../../../lib/types';
import EmojiPuzzle from '../../../components/EmojiPuzzle';
import Timer from '../../../components/Timer';
import ScoreBoard from '../../../components/ScoreBoard';

interface PuzzleData {
  id: string;
  emoji: string;
  category: string;
  hint?: string;
}

export default function GamePage() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const router = useRouter();

  const [puzzle, setPuzzle] = useState<PuzzleData | null>(null);
  const [players, setPlayers] = useState<Record<string, Player>>({});
  const [myId, setMyId] = useState('');
  const [roundEndTime, setRoundEndTime] = useState<number>(0);
  const [roundTime, setRoundTime] = useState(60);
  const [roundNumber, setRoundNumber] = useState(1);
  const [totalRounds, setTotalRounds] = useState(5);
  const [hasGuessed, setHasGuessed] = useState(false);
  const [revealedAnswer, setRevealedAnswer] = useState<string | null>(null);
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [phase, setPhase] = useState<'playing' | 'roundEnd'>('playing');

  useEffect(() => {
    const socket = getSocket();
    const id = socket.id ?? '';
    setMyId(id);

    // ── Request current game state on mount (fixes race condition) ──
    socket.emit('get-game-state', { roomCode });

    // Server sends current snapshot immediately after get-game-state
    socket.on('game-state', ({ puzzle: p, roundEndTime: ret, roundNumber: rn, totalRounds: tr, players: pl, state, answer }) => {
      setPuzzle(p);
      setRoundEndTime(ret ?? 0);
      setRoundNumber(rn);
      setTotalRounds(tr);
      setPlayers(pl);
      setHasGuessed(!!pl[socket.id ?? '']?.hasGuessed);
      if (state === 'roundEnd') {
        setPhase('roundEnd');
        setRevealedAnswer(answer ?? null);
      } else {
        setPhase('playing');
        setRevealedAnswer(null);
      }
    });

    // Also handle the case where we're still in the lobby when game starts
    socket.on('game-started', ({ puzzle: p, roundEndTime: ret, roundNumber: rn, totalRounds: tr, players: pl }) => {
      setPuzzle(p);
      setRoundEndTime(ret);
      setRoundNumber(rn);
      setTotalRounds(tr);
      setPlayers(pl);
      setHasGuessed(false);
      setRevealedAnswer(null);
      setLastPoints(null);
      setPhase('playing');
    });

    socket.on('guess-result', ({ correct, points, playerId, players: updated }) => {
      setPlayers(updated);
      if (correct && playerId === socket.id) {
        setHasGuessed(true);
        setLastPoints(points);
      }
    });

    socket.on('round-ended', ({ answer, players: updated }) => {
      setPlayers(updated);
      setRevealedAnswer(answer);
      setPhase('roundEnd');
    });

    socket.on('next-round', ({ puzzle: p, roundEndTime: ret, roundNumber: rn, totalRounds: tr, players: pl }) => {
      setPuzzle(p);
      setRoundEndTime(ret);
      setRoundNumber(rn);
      setTotalRounds(tr);
      setPlayers(pl);
      setHasGuessed(false);
      setRevealedAnswer(null);
      setLastPoints(null);
      setPhase('playing');
    });

    socket.on('game-over', () => {
      router.push(`/results/${roomCode}`);
    });

    socket.on('player-left', ({ players: updated }) => {
      if (updated) setPlayers(updated);
    });

    return () => {
      socket.off('game-state');
      socket.off('game-started');
      socket.off('guess-result');
      socket.off('round-ended');
      socket.off('next-round');
      socket.off('game-over');
      socket.off('player-left');
    };
  }, [roomCode, router]);

  const handleGuess = (guess: string) => {
    const socket = getSocket();
    socket.emit('submit-guess', { roomCode, guess });
  };

  if (!puzzle) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center text-gray-400 animate-pulse text-lg">Loading game…</div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] px-4 py-6">
      <div className="max-w-5xl mx-auto">
        {/* Round header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-semibold text-indigo-500 uppercase tracking-widest">Round</span>
            <p className="text-2xl font-bold text-gray-800">
              {roundNumber} <span className="text-gray-300">/ {totalRounds}</span>
            </p>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: totalRounds }).map((_, i) => (
              <div
                key={i}
                className={`h-2 w-8 rounded-full ${i < roundNumber ? 'bg-indigo-500' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main puzzle area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              {phase === 'roundEnd' && revealedAnswer ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="text-6xl">{puzzle.emoji}</div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">The answer was</p>
                    <p className="text-3xl font-bold text-indigo-600">{revealedAnswer}</p>
                  </div>
                  <p className="text-gray-400 text-sm animate-pulse">Next round starting soon…</p>
                </div>
              ) : (
                <>
                  <EmojiPuzzle
                    emoji={puzzle.emoji}
                    category={puzzle.category}
                    hint={puzzle.hint}
                    hasGuessed={hasGuessed}
                    onSubmit={handleGuess}
                  />
                  {lastPoints !== null && (
                    <div className="mt-4 text-center">
                      <span className="inline-block bg-green-100 text-green-700 font-bold px-4 py-2 rounded-full text-sm animate-bounce">
                        +{lastPoints} points! 🎉
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {phase === 'playing' && roundEndTime > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex justify-center">
                <Timer roundEndTime={roundEndTime} roundTime={roundTime} />
              </div>
            )}
            <ScoreBoard players={players} myId={myId} />
          </div>
        </div>
      </div>
    </div>
  );
}
