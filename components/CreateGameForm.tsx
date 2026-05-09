'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CategorySelector from './CategorySelector';
import { getSocket } from '../lib/socket-client';
import { GameSettings } from '../lib/types';
import { ALL_CATEGORIES } from '../lib/gameData';

const DEFAULT_CATEGORIES = ['Hollywood movie', 'TV Shows', 'Music', 'Books'];

export default function CreateGameForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [roundTime, setRoundTime] = useState(60);
  const [totalRounds, setTotalRounds] = useState(5);
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = () => {
    if (!name.trim()) { setError('Please enter your name'); return; }
    if (categories.length === 0) { setError('Select at least one category'); return; }
    setError('');
    setLoading(true);

    const socket = getSocket();
    const settings: GameSettings = { roundTime, totalRounds, categories };

    socket.emit('create-room', { playerName: name.trim(), settings });

    socket.once('room-created', ({ roomCode, player }) => {
      sessionStorage.setItem('playerId', socket.id ?? '');
      sessionStorage.setItem('playerName', player.name);
      sessionStorage.setItem('isHost', 'true');
      router.push(`/lobby/${roomCode}`);
    });

    socket.once('error', ({ message }) => {
      setError(message);
      setLoading(false);
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          maxLength={20}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Round Time (seconds)</label>
        <select
          value={roundTime}
          onChange={(e) => setRoundTime(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value={30}>30 seconds</option>
          <option value={60}>60 seconds</option>
          <option value={90}>90 seconds</option>
          <option value={120}>120 seconds</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Number of Rounds</label>
        <select
          value={totalRounds}
          onChange={(e) => setTotalRounds(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {[3, 5, 7, 10].map((n) => (
            <option key={n} value={n}>{n} rounds</option>
          ))}
        </select>
      </div>

      <CategorySelector selected={categories} onChange={setCategories} />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleCreate}
        disabled={loading}
        className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
      >
        {loading ? 'Creating…' : 'Create Game'}
      </button>
    </div>
  );
}
