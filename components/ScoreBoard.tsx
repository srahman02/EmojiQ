'use client';

import { Player } from '../lib/types';

interface Props {
  players: Record<string, Player>;
  myId: string;
}

export default function ScoreBoard({ players, myId }: Props) {
  const sorted = Object.values(players).sort((a, b) => b.score - a.score);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-4 py-3 bg-indigo-50 border-b border-indigo-100">
        <h3 className="font-bold text-indigo-800 text-sm">Scoreboard</h3>
      </div>
      <ul className="divide-y divide-gray-50">
        {sorted.map((p, i) => (
          <li key={p.id} className={`flex items-center justify-between px-4 py-2.5 ${p.id === myId ? 'bg-indigo-50' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="text-sm w-5 text-center font-semibold text-gray-400">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
              </span>
              <span className={`text-sm font-medium ${p.id === myId ? 'text-indigo-700' : 'text-gray-700'}`}>
                {p.name} {p.id === myId && '(you)'}
              </span>
              {p.hasGuessed && <span className="text-green-500 text-xs">✓</span>}
            </div>
            <span className="font-bold text-indigo-600 text-sm">{p.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
