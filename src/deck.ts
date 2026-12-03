import { wordsFor, type Category, type WordText } from "./words.ts";

function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Deals words without repeats until the chosen category runs out. */
export function createDeck() {
  let cards: WordText[] = [];
  const seen = new Set<WordText>();

  return {
    draw(category: Category): WordText {
      if (!cards.length) {
        let fresh = wordsFor(category).filter((w) => !seen.has(w));
        if (!fresh.length) {
          seen.clear();
          fresh = [...wordsFor(category)];
        }
        cards = shuffle(fresh);
      }
      const word = cards.pop()!;
      seen.add(word);
      return word;
    },
    /** Drops the undealt cards (after a settings change) but remembers what was seen. */
    reset() {
      cards = [];
    },
  };
}
