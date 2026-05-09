const HOW_TO_STEPS = [
  { step: '1', title: 'Create or Join', desc: 'Click "Create Game" to host, or "Join Game" to enter a friend\'s room code.' },
  { step: '2', title: 'Pick Your Settings', desc: 'Choose categories, round time, and number of rounds. Share the 6-letter code.' },
  { step: '3', title: 'EmojiQ', desc: 'Each round shows an emoji sequence. Type the correct answer before the timer runs out.' },
  { step: '4', title: 'Score Points', desc: 'Faster correct answers earn more points. Top score at the end wins!' },
];

const FAQS = [
  {
    q: 'How do you play EmojiQ?',
    a: 'Create a game room and share the 6-character code with friends. The host starts the game, and each round displays emoji clues representing a movie, song, TV show, book, or phrase. Type the correct answer to score points — the faster you guess, the more points you earn.',
  },
  {
    q: 'Is EmojiQ free to play?',
    a: 'Yes — 100% free. No download, no account, no payment. Open the site, create or join a room, and play instantly in any browser.',
  },
  {
    q: 'How many players can play at once?',
    a: 'There is no hard limit. Share your room code with as many friends as you like and everyone can join the same game in real time.',
  },
  {
    q: 'What categories are included?',
    a: 'The game has 12 categories with 500+ puzzles: Hollywood Movies, TV Shows, Music, Books, Brands, Places, Animals, Technology, Sports, Food & Drink, Video Games, and Entertainment.',
  },
  {
    q: 'Can I play on my phone?',
    a: 'Yes. EmojiQ is fully responsive and works on any smartphone, tablet, or desktop browser — no app needed.',
  },
  {
    q: 'How is scoring calculated?',
    a: 'The first correct answer earns 100 base points plus a time bonus. Subsequent correct guesses earn 50 base points plus a time bonus. The time bonus rewards speed — guessing early in the round gives more points.',
  },
];

export default function HomeStaticContent() {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-16">

      {/* How to Play */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center mb-8">How to Play</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HOW_TO_STEPS.map(({ step, title, desc }) => (
            <div key={step} className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex gap-4">
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                {step}
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{title}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center mb-2">500+ Puzzles Across 12 Categories</h2>
        <p className="text-center text-gray-400 dark:text-gray-500 text-sm mb-6">New categories added regularly</p>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { icon: '🎬', label: 'Hollywood Movies' },
            { icon: '📺', label: 'TV Shows' },
            { icon: '🎵', label: 'Music' },
            { icon: '📚', label: 'Books' },
            { icon: '🏷️', label: 'Brands' },
            { icon: '🌍', label: 'Places' },
            { icon: '🦁', label: 'Animals' },
            { icon: '💻', label: 'Technology' },
            { icon: '⚽', label: 'Sports' },
            { icon: '🍕', label: 'Food & Drink' },
            { icon: '🎮', label: 'Video Games' },
            { icon: '🎭', label: 'Entertainment' },
          ].map(({ icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-full px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 shadow-sm">
              <span>{icon}</span>{label}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center mb-6">Frequently Asked Questions</h2>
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
      </section>

      {/* Bottom CTA */}
      <section className="mt-14 text-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Ready to Play?</h2>
        <p className="text-indigo-100 text-sm mb-4">Free, instant, no sign-up needed. Just create a room and share the code.</p>
        <a href="#top" className="inline-block bg-white text-indigo-600 font-bold px-6 py-2.5 rounded-xl hover:bg-indigo-50 transition text-sm">
          Start Playing →
        </a>
      </section>
    </div>
  );
}
