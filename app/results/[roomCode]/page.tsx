'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSocket } from '../../../lib/socket-client';
import { getFinalScores } from '../../../lib/firebase-client';
import Link from 'next/link';

interface FinalPlayer {
  name: string;
  score: number;
}

export default function ResultsPage() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const router = useRouter();
  const [players, setPlayers] = useState<Record<string, FinalPlayer>>({});
  const [loaded, setLoaded] = useState(false);
  const [myId, setMyId] = useState('');

  useEffect(() => {
    const socket = getSocket();
    setMyId(socket.id ?? '');

    // Try socket first (if game just ended)
    socket.on('game-over', ({ players: final }) => {
      setPlayers(final);
      setLoaded(true);
    });

    // Fallback: load from Firebase (on refresh)
    getFinalScores(roomCode).then((scores) => {
      if (scores && !loaded) {
        setPlayers(scores);
        setLoaded(true);
      }
    });

    return () => { socket.off('game-over'); };
  }, [roomCode]);

  const sorted = Object.entries(players).sort(([, a], [, b]) => b.score - a.score);
  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🏆</div>
          <h2 className="text-3xl font-extrabold text-gray-800">Game Over!</h2>
          <p className="text-gray-400 mt-1 text-sm">Final Leaderboard — Room {roomCode}</p>
        </div>

        {!loaded ? (
          <div className="text-center text-gray-400 animate-pulse">Loading results…</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            {sorted.map(([id, player], i) => (
              <div
                key={id}
                className={`flex items-center justify-between px-5 py-4 ${i < sorted.length - 1 ? 'border-b border-gray-50' : ''} ${i === 0 ? 'bg-yellow-50' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl w-8 text-center">{medals[i] ?? `${i + 1}.`}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{player.name}</p>
                    {id === myId && <span className="text-xs text-indigo-500">That&apos;s you!</span>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-indigo-600">{player.score}</p>
                  <p className="text-xs text-gray-400">points</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <Link
            href="/"
            className="flex-1 py-3 text-center bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition"
          >
            Play Again
          </Link>
          <button
            onClick={() => {
              navigator.clipboard.writeText(`Join my emoji game! Room: ${roomCode} at ${window.location.origin}`);
            }}
            className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Share 🔗
          </button>
        </div>
      </div>
    </div>
  );
}
