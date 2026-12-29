export function calculateScore({ isCorrect, elapsedMs, timeLimitMs = 10000 }) {
  if (!isCorrect) return 0;

  const remaining = Math.max(0, timeLimitMs - elapsedMs);
  const speedBonus = Math.round((remaining / timeLimitMs) * 500);

  return 1000 + speedBonus;
}
