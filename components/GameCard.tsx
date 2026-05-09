'use client';

import { useState, useEffect } from 'react';
import CreateGameForm from './CreateGameForm';
import JoinGameForm from './JoinGameForm';
import QIcon from './QIcon';

const FLOATING_EMOJIS = ['🎬', '🎵', '📚', '🏆', '🌍', '🎮', '🍿', '🎭', '🎤', '🦁', '🚀', '💎', '🎸', '🐉'];

const TICKER_ITEMS = [
  { emoji: '🦁👑', label: 'The Lion King' },
  { emoji: '💀⚗️', label: 'Breaking Bad' },
  { emoji: '⚡🧙', label: 'Harry Potter' },
  { emoji: '🍕🇮🇹🧀', label: 'Pizza' },
  { emoji: '🦈🌊', label: 'Jaws' },
  { emoji: '🍄👨🌟', label: 'Super Mario' },
  { emoji: '⚽🏆🌍', label: 'FIFA World Cup' },
  { emoji: '🦑🟢🔴', label: 'Squid Game' },
  { emoji: '💊🔴🔵🕶️', label: 'The Matrix' },
  { emoji: '🧱⛏️🌲', label: 'Minecraft' },
  { emoji: '🧙‍♂️💍🌋', label: 'Lord of the Rings' },
  { emoji: '🎤🌟💫', label: 'Thriller' },
  { emoji: '☕🟢', label: 'Starbucks' },
  { emoji: '🗼🇫🇷', label: 'Eiffel Tower' },
  { emoji: '🦒🌍', label: 'Giraffe' },
  { emoji: '🎩🃏💰', label: 'Money Heist' },
];

interface FloatItem {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export default function GameCard() {
  const [tab, setTab] = useState<'join' | 'create'>('create');
  const [floaters, setFloaters] = useState<FloatItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const items: FloatItem[] = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      emoji: FLOATING_EMOJIS[i % FLOATING_EMOJIS.length],
      left: Math.random() * 95,
      size: 18 + Math.random() * 22,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 8,
    }));
    setFloaters(items);
  }, []);

  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div id="top" className="relative flex flex-col items-center px-4 pt-12 pb-4 overflow-hidden">
      {mounted && floaters.map((f) => (
        <span
          key={f.id}
          className="fixed bottom-0 float-emoji select-none"
          style={{ left: `${f.left}%`, fontSize: f.size, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s`, opacity: 0 }}
        >
          {f.emoji}
        </span>
      ))}

      {/* Hero */}
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="flex justify-center mb-5 animate-pop-in">
          <QIcon size={72} id="hero-q" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight shimmer-text">
          Think You Know<br />Your Emojis?
        </h1>
        <p className="mt-3 text-gray-500 text-lg animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Race your friends to decode emoji puzzles in real time. 🔥
        </p>
      </div>

      {/* Ticker */}
      <div className="w-full max-w-2xl overflow-hidden mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="ticker-track gap-6">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-full px-3 py-1.5 shadow-sm text-sm font-medium text-gray-600 dark:text-gray-400 mx-2 flex-shrink-0">
              <span className="text-base">{item.emoji}</span>
              <span className="text-gray-400 text-xs">{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Game card */}
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden animate-fade-in-up" style={{ animationDelay: '350ms' }}>
        <div className="flex border-b border-gray-100 dark:border-gray-800">
          {(['join', 'create'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-4 text-sm font-semibold capitalize transition-all duration-200 ${tab === t ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
            >
              {t === 'join' ? '🔑 Join Game' : '🎮 Create Game'}
            </button>
          ))}
        </div>
        <div className="p-6">
          <div key={tab} className="animate-fade-in-up" style={{ animationDuration: '0.25s' }}>
            {tab === 'create' ? <CreateGameForm /> : <JoinGameForm />}
          </div>
        </div>
      </div>

      {/* Feature cards */}
      <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg w-full text-center">
        {[
          { emoji: '⚡', label: 'Real-time', desc: 'Instant score updates' },
          { emoji: '🎯', label: '500+ Puzzles', desc: 'Across 12 categories' },
          { emoji: '🏆', label: 'Compete', desc: 'Beat your friends' },
        ].map(({ emoji, label, desc }, i) => (
          <div key={label} className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 animate-fade-in-up hover:shadow-md hover:-translate-y-1 transition-all duration-200" style={{ animationDelay: `${450 + i * 80}ms` }}>
            <div className="text-2xl mb-1">{emoji}</div>
            <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{label}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
