'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSocket } from '../lib/socket-client';

export default function JoinGameForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleJoin = () => {
    if (!name.trim()) { setError('Please enter your name'); return; }
    if (code.trim().length < 6) { setError('Enter a valid 6-character room code'); return; }
    setError('');
    setLoading(true);

    const socket = getSocket();
    socket.emit('join-room', { roomCode: code.trim().toUpperCase(), playerName: name.trim() });

    socket.once('room-joined', ({ room }) => {
      sessionStorage.setItem('playerId', socket.id ?? '');
      sessionStorage.setItem('playerName', name.trim());
      sessionStorage.setItem('isHost', 'false');
      router.push(`/lobby/${room.code}`);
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
        <label className="block text-sm font-medium text-gray-700 mb-1">Room Code</label>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Enter 6-character code"
          maxLength={6}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleJoin}
        disabled={loading}
        className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
      >
        {loading ? 'Joining…' : 'Join Game'}
      </button>
    </div>
  );
}
