export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function normalizeAnswer(answer: string): string {
  return answer
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkAnswer(guess: string, answer: string): boolean {
  return normalizeAnswer(guess) === normalizeAnswer(answer);
}

export function calculateScore(
  isFirstCorrect: boolean,
  timeLeft: number,
  roundTime: number
): number {
  const base = isFirstCorrect ? 100 : 50;
  const timeBonus = Math.floor((timeLeft / roundTime) * 50);
  return base + timeBonus;
}

export function formatTime(seconds: number): string {
  return seconds <= 0 ? '0' : String(seconds);
}
