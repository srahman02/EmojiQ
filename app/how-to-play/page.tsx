import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'How to Play — EmojiQ Multiplayer Game',
  description: 'Learn how to play EmojiQ. Step-by-step guide to creating rooms, joining games, guessing emoji clues, and winning with the highest score.',
};

export default function HowToPlayPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mb-2">How to Play EmojiQ</h1>
      <p className="text-gray-400 dark:text-gray-500 text-sm mb-10">A complete guide to playing and winning.</p>

      <div className="space-y-8">
        {[
          {
            step: 1, title: 'Create or Join a Game',
            content: `Go to the home page and choose "Create Game" or "Join Game".\n\n• **Create Game** — You become the host. Set the round time (30–120 seconds), number of rounds (3–10), and which categories to include.\n• **Join Game** — Enter the 6-character room code shared by your host and your name.`,
          },
          {
            step: 2, title: 'Wait in the Lobby',
            content: 'Once in the lobby you\'ll see all players who have joined. The host sees a "Start Game" button — other players wait. Share the room code with more friends before starting.',
          },
          {
            step: 3, title: 'EmojiQ Clue',
            content: 'Each round shows a sequence of emojis representing a movie, TV show, song, book, brand, place, animal, or other concept. Type your answer in the box and press "Guess!" — answers are not case sensitive and ignore punctuation.',
          },
          {
            step: 4, title: 'Score Points Fast',
            content: 'The faster you guess correctly, the more points you earn. First correct answer: 100 base points + time bonus. Later correct answers: 50 base points + time bonus. Wrong guesses score nothing — but you can keep trying until the round ends.',
          },
          {
            step: 5, title: 'Round End & Next Round',
            content: 'When everyone has guessed or the timer runs out, the correct answer is revealed and scores are updated. After a short pause the next round begins automatically.',
          },
          {
            step: 6, title: 'Final Leaderboard',
            content: 'After all rounds are complete, a final leaderboard shows everyone\'s total score. The player with the most points wins! Scores are saved so you can share the results even after the game ends.',
          },
        ].map(({ step, title, content }) => (
          <div key={step} className="flex gap-4">
            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
              {step}
            </div>
            <div>
              <h2 className="font-bold text-gray-800 dark:text-gray-100 mb-1">{title}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line">{content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-indigo-50 dark:bg-indigo-950 rounded-2xl border border-indigo-100 dark:border-indigo-900">
        <h3 className="font-bold text-indigo-800 dark:text-indigo-300 mb-1 text-sm">Pro tip</h3>
        <p className="text-indigo-600 dark:text-indigo-400 text-sm">Speed matters as much as knowledge. Even if you're not sure, type your best guess early — a partial attempt can spark the right answer, and every second saved adds bonus points.</p>
      </div>

      <Link href="/" className="inline-block mt-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition text-sm">
        Play Now →
      </Link>
    </div>
  );
}
