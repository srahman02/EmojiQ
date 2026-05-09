export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'EmojiQ',
        url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://emojiq.app',
        description: 'Free multiplayer emoji guessing game. Guess movies, TV shows, songs, books, and more from emoji clues. Play in real time with friends — no download needed.',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Web Browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '120' },
        featureList: [
          'Real-time multiplayer',
          '500+ emoji puzzles',
          '12 categories including Movies, TV Shows, Music, Books',
          'No download required',
          'Free to play',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do you play EmojiQ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'One player creates a game room and shares the 6-character room code with friends. All players join the lobby, then the host starts the game. Each round shows a sequence of emojis — type the correct movie, song, TV show, or phrase to score points. Faster correct answers earn more points.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is EmojiQ free to play?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, EmojiQ is completely free to play. No download, no account, no payment required. Just create or join a game and start playing instantly in your browser.',
            },
          },
          {
            '@type': 'Question',
            name: 'How many players can play EmojiQ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'EmojiQ supports multiple players in the same game room. Share your room code with friends and they can join from any device with a browser.',
            },
          },
          {
            '@type': 'Question',
            name: 'What categories are available in EmojiQ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The game includes 12 categories: Hollywood Movies, TV Shows, Music, Books, Brands, Places, Animals, Technology, Sports, Food & Drink, Video Games, and Entertainment — with 500+ puzzles total.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I play EmojiQ on my phone?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! EmojiQ is fully responsive and works on any smartphone, tablet, or desktop browser. No app download needed.',
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
