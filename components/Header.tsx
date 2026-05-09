'use client';

import Link from 'next/link';
import QIcon from './QIcon';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition">
          <QIcon size={34} id="header-q" />
          <span className="font-extrabold text-xl tracking-tight text-gray-800 dark:text-gray-100">
            Emoji<span className="text-indigo-600">Q</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
            <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Home</Link>
            <Link href="/how-to-play" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">How to Play</Link>
            <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About</Link>
            <Link href="/faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">FAQ</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
