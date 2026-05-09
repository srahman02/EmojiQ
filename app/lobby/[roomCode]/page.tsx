'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSocket } from '../../../lib/socket-client';
import { Player } from '../../../lib/types';
import PlayerList from '../../../components/PlayerList';

export default function LobbyPage() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const router = useRouter();
  const [players, setPlayers] = useState<Record<string, Player>>({});
  const [hostId, setHostId] = useState('');
  const [myId, setMyId] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [copied, setCopied] = useState(false);
  const [settings, setSettings] = useState({ totalRounds: 5, roundTime: 60, categories: [] as string[] });

  useEffect(() => {
    const socket = getSocket();
    setMyId(socket.id ?? '');
    setIsHost(sessionStorage.getItem('isHost') === 'true');

    // If we created the room, we got room-created already — re-subscribe
    socket.emit('rejoin-lobby', { roomCode });

    socket.on('room-joined', ({ room }) => {
      setPlayers(room.players);
      setHostId(room.host);
      setSettings(room.settings);
    });

    socket.on('player-joined', ({ player }) => {
      setPlayers((prev) => ({ ...prev, [player.id]: player }));
    });

    socket.on('player-left', ({ playerId, newHost, players: updated }) => {
      setPlayers(updated ?? {});
      if (newHost) setHostId(newHost);
    });

    socket.on('game-started', (data) => {
      router.push(`/game/${roomCode}`);
    });

    // Restore state if host reconnects
    socket.on('connect', () => {
      setMyId(socket.id ?? '');
    });

    return () => {
      socket.off('room-joined');
      socket.off('player-joined');
      socket.off('player-left');
      socket.off('game-started');
    };
  }, [roomCode, router]);

  // Populate own player on host side (room-created fires before this mounts)
  useEffect(() => {
    const socket = getSocket();
    const name = sessionStorage.getItem('playerName') ?? 'You';
    const id = socket.id ?? '';
    if (id && isHost) {
      setMyId(id);
      setHostId(id);
      setPlayers((prev) =>
        prev[id] ? prev : { [id]: { id, name, score: 0, hasGuessed: false, isHost: true, online: true } }
      );
    }
  }, [isHost]);

  const handleStart = () => {
    const socket = getSocket();
    socket.emit('start-game', { roomCode });
  };

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const playerCount = Object.keys(players).length;

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Game Lobby</h2>
          <p className="text-gray-400 text-sm mt-1">Share the code with friends to join</p>

          <button
            onClick={copyCode}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-50 border-2 border-dashed border-indigo-300 rounded-xl hover:bg-indigo-100 transition"
          >
            <span className="text-2xl font-bold tracking-widest text-indigo-700 font-mono">{roomCode}</span>
            <span className="text-indigo-400 text-sm">{copied ? '✓ Copied!' : '📋 Copy'}</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">{playerCount} Player{playerCount !== 1 ? 's' : ''}</h3>
            <span className="text-xs text-gray-400">{settings.totalRounds} rounds · {settings.roundTime}s each</span>
          </div>
          <PlayerList players={players} hostId={hostId} />
        </div>

        {isHost ? (
          <button
            onClick={handleStart}
            disabled={playerCount < 1}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:opacity-90 transition disabled:opacity-50 text-lg"
          >
            Start Game 🎮
          </button>
        ) : (
          <div className="text-center py-4 text-gray-400 text-sm animate-pulse">
            Waiting for the host to start the game…
          </div>
        )}
      </div>
    </div>
  );
}
