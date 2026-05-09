import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'FAQ — EmojiQ Game',
  description: 'Frequently asked questions about EmojiQ — how to play, scoring, categories, multiplayer, and more.',
};

const FAQS = [
  { q: 'How do I start a game?', a: 'Click "Create Game" on the home page, enter your name, choose your settings (round time, number of rounds, categories), then click Create. You\'ll get a 6-character room code — share it with friends so they can join.' },
  { q: 'How do friends join my game?', a: 'Share your 6-character room code. Friends go to the home page, click "Join Game", enter the code and their name, and they\'ll appear in your lobby instantly.' },
  { q: 'Is the game free?', a: 'Yes, completely free. No account needed, no payment, no download.' },
  { q: 'How does scoring work?', a: 'The first player to answer correctly gets 100 base points plus a time bonus (up to 50 extra points based on how fast they answered). Subsequent correct answers get 50 base points plus a time bonus. Wrong guesses score nothing.' },
  { q: 'What categories can I choose?', a: 'Hollywood Movies, TV Shows, Music, Books, Brands, Places, Animals, Technology, Sports, Food & Drink, Video Games, and Entertainment. You can select any combination when creating a game.' },
  { q: 'How many rounds can I play?', a: 'You can set 3, 5, 7, or 10 rounds when creating a game.' },
  { q: 'Can I play alone?', a: 'Yes — create a game and start it solo to practice. But it\'s much more fun with friends!' },
  { q: 'Does the answer have to be exact?', a: 'No. Answers are matched case-insensitively and ignore punctuation, so "the lion king", "Lion King", and "THE LION KING" all count as correct.' },
  { q: 'What happens if nobody guesses correctly?', a: 'When the timer runs out, the round ends and the correct answer is revealed to everyone. No points are awarded for that round.' },
  { q: 'Can I play on mobile?', a: 'Yes. The game is fully responsive and works on any smartphone or tablet browser.' },
];

export default function FaqPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 dark:text-gray-500 text-sm mb-10">Everything you need to know about EmojiQ.</p>

      <div className="space-y-3">
        {FAQS.map(({ q, a }) => (
          <details key={q} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm group">
            <summary className="px-5 py-4 font-semibold text-gray-800 dark:text-gray-100 text-sm cursor-pointer list-none flex justify-between items-center">
              {q}
              <span className="text-indigo-400 text-lg group-open:rotate-45 transition-transform duration-200 inline-block">+</span>
            </summary>
            <p className="px-5 pb-4 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{a}</p>
          </details>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-4">Still have questions?</p>
        <Link href="/" className="inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition text-sm">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
