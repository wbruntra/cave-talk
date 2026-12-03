import { useEffect } from "preact/hooks";
import type { WordText } from "../words.ts";
import { Tally } from "./Tally.tsx";
import { Translation } from "./Translation.tsx";
import { Word } from "./Word.tsx";

type Props = {
  word: WordText;
  /** Changes with every word dealt. */
  turn: number;
  score: number;
  categoryLabel: string;
  secs: number;
  msLeft: number;
  onAnswer: (got: boolean) => void;
  onDone: () => void;
};

export function Play({ word, turn, score, categoryLabel, secs, msLeft, onAnswer, onDone }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key !== "g" && key !== "s") return;
      e.preventDefault();
      onAnswer(key === "g");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onAnswer]);

  return (
    <div class="view v-play">
      <div class="top">
        {secs > 0 && (
          <div class="timer">
            <div class="track" aria-hidden="true">
              <div class="fill" style={{ transform: `scaleX(${(msLeft / (secs * 1000)).toFixed(3)})` }} />
            </div>
            <span class="secs">{Math.ceil(msLeft / 1000)}</span>
          </div>
        )}
        <span class="kicker cat">{categoryLabel}</span>
      </div>
      <div class="stage" aria-live="polite" aria-atomic="true">
        <Word key={turn} text={word} />
      </div>
      <Translation key={turn} word={word} />
      <div class="score" aria-label="Score">
        <span class="n">{score}</span>
        <Tally count={score} />
      </div>
      <div class="actions">
        <button class="btn ghost" type="button" onClick={() => onAnswer(false)}>Skip</button>
        <button class="btn" type="button" onClick={() => onAnswer(true)}>Got it</button>
      </div>
      <div class="foot">
        <p class="hint">Keys: G got it, S skip</p>
        <button class="btn link" type="button" onClick={onDone}>End round</button>
      </div>
    </div>
  );
}
