'use client';

import { useState, useEffect, useRef } from 'react';

interface Props {
  emoji: string;
  category: string;
  hint?: string;
  hasGuessed: boolean;
  onSubmit: (guess: string) => void;
}

export default function EmojiPuzzle({ emoji, category, hint, hasGuessed, onSubmit }: Props) {
  const [guess, setGuess] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setGuess('');
    inputRef.current?.focus();
  }, [emoji]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guess.trim() || hasGuessed) return;
    onSubmit(guess.trim());
    setGuess('');
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <p className="text-xs font-medium text-indigo-500 uppercase tracking-widest mb-2">{category}</p>
        <div className="text-8xl leading-none tracking-wide select-none">{emoji}</div>
        {hint && (
          <p className="mt-3 text-sm text-gray-400 italic">Hint: {hint}</p>
        )}
      </div>

      {hasGuessed ? (
        <div className="flex items-center gap-2 text-green-600 font-semibold text-lg">
          <span className="text-2xl">✅</span> You guessed it! Waiting for others…
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Type your answer…"
            className="flex-1 px-4 py-3 border-2 border-indigo-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 font-medium"
          />
          <button
            type="submit"
            disabled={!guess.trim()}
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
          >
            Guess!
          </button>
        </form>
      )}
    </div>
  );
}
