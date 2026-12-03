/** Records a round's score. Returns the previous best for this round length. */
export function recordBest(secs: number, score: number): number {
  const key = `cavetalk-best-${secs}`;
  let prev = 0;
  try {
    prev = parseInt(localStorage.getItem(key) || "0", 10) || 0;
    if (score > prev) localStorage.setItem(key, String(score));
  } catch {
    // Storage can be blocked; the game works without it.
  }
  return prev;
}
