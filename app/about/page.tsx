import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About — EmojiQ Multiplayer Game',
  description: 'Learn about EmojiQ — a free real-time multiplayer party game where you guess movies, songs, books, and more from emoji clues.',
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">About EmojiQ</h1>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
        EmojiQ is a free, real-time multiplayer party game where players compete to decode emoji sequences into the correct movie, song, TV show, book, brand, or phrase.
      </p>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
        No downloads, no accounts, no payment. Create a game room, share the 6-character code with friends, and start playing instantly from any browser on any device.
      </p>

      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 mt-8">What makes it fun?</h2>
      <ul className="list-disc list-inside text-gray-500 dark:text-gray-400 space-y-2 text-sm leading-relaxed">
        <li>Real-time competition — see scores update the moment someone guesses correctly</li>
        <li>500+ puzzles across 12 categories so every game feels fresh</li>
        <li>Time-based scoring rewards speed, not just knowledge</li>
        <li>Works on phones, tablets, and desktops — everyone in a room can play</li>
      </ul>

      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 mt-8">Built by KnitCode</h2>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
        EmojiQ was created by KnitCode as a fun project to bring people together through pop culture and quick thinking. We add new puzzles and categories regularly.
      </p>

      <Link href="/" className="inline-block mt-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition text-sm">
        Play Now →
      </Link>
    </div>
  );
}
