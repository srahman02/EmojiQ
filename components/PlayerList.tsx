'use client';

import { Player } from '../lib/types';

interface Props {
  players: Record<string, Player>;
  hostId: string;
  showScores?: boolean;
}

export default function PlayerList({ players, hostId, showScores = false }: Props) {
  const sorted = Object.values(players).sort((a, b) =>
    showScores ? b.score - a.score : (a.isHost ? -1 : 1)
  );

  return (
    <div className="space-y-2">
      {sorted.map((player, i) => (
        <div
          key={player.id}
          className="flex items-center justify-between bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3">
            {showScores && (
              <span className="text-lg font-bold text-gray-400 w-6">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`}
              </span>
            )}
            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
              {player.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-gray-900 text-sm">{player.name}</p>
              {player.isHost && (
                <span className="text-xs text-indigo-500 font-medium">Host 👑</span>
              )}
            </div>
          </div>
          {showScores && (
            <span className="font-bold text-indigo-600">{player.score} pts</span>
          )}
          {!showScores && player.hasGuessed && (
            <span className="text-green-500 text-lg">✓</span>
          )}
        </div>
      ))}
    </div>
  );
}
