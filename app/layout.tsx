import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import JsonLd from "../components/JsonLd";
import ThemeProvider from "../components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EmojiQ — Think You Know Your Emojis?",
  description: "Race your friends to decode emoji puzzles in real time. 500+ puzzles across 12 categories — movies, music, TV shows, books and more. Free multiplayer party game, no download needed.",
  keywords: "emojiq, emoji guessing game, multiplayer emoji game, emoji quiz, party game online, free online game",
  openGraph: {
    title: "EmojiQ — Think You Know Your Emojis?",
    description: "Race friends to decode emoji puzzles in real time. 500+ puzzles, 12 categories. Free to play!",
    type: "website",
    url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://emojiq.app',
  },
  twitter: {
    card: "summary_large_image",
    title: "EmojiQ — Think You Know Your Emojis?",
    description: "Real-time multiplayer emoji party game. 500+ puzzles, totally free!",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{const t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}` }} />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ThemeProvider>
          <JsonLd />
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="text-center py-4 text-xs text-gray-400 dark:text-gray-600 border-t border-gray-100 dark:border-gray-800 dark:bg-gray-950">
            © 2026 KnitCode. All rights reserved.
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
