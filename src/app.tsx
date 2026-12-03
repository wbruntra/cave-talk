import { useCallback, useState } from "preact/hooks";
import { Chips } from "./components/Chips.tsx";
import { Idle } from "./components/Idle.tsx";
import { Over, type Answer } from "./components/Over.tsx";
import { Play } from "./components/Play.tsx";
import { createDeck } from "./deck.ts";
import { useCountdown } from "./useCountdown.ts";
import { CATEGORIES, type Category, type WordText } from "./words.ts";

const TIMES: [number, string][] = [
  [30, "30 sec"],
  [60, "60 sec"],
  [90, "90 sec"],
  [0, "No timer"],
];

type Phase = { name: "idle"; again: boolean } | { name: "play" } | { name: "over"; timeUp: boolean };

type Round = { word: WordText; turn: number; log: Answer[] };

export function App() {
  const [category, setCategory] = useState<Category>("all");
  const [secs, setSecs] = useState(60);
  const [phase, setPhase] = useState<Phase>({ name: "idle", again: false });
  const [round, setRound] = useState<Round>({ word: "" as WordText, turn: 0, log: [] });
  const [deck] = useState(createDeck);

  const playing = phase.name === "play";
  const msLeft = useCountdown(playing, secs, () => setPhase({ name: "over", timeUp: true }));
  const low = playing && secs > 0 && Math.ceil(msLeft / 1000) <= 10;

  function start() {
    const word = deck.draw(category);
    setRound((r) => ({ word, turn: r.turn + 1, log: [] }));
    setPhase({ name: "play" });
  }

  const answer = useCallback(
    (got: boolean) => {
      setRound((r) => ({
        word: deck.draw(category),
        turn: r.turn + 1,
        log: [...r.log, { word: r.word, got }],
      }));
    },
    [deck, category],
  );

  function change<T>(set: (value: T) => void) {
    return (value: T) => {
      deck.reset();
      set(value);
    };
  }

  return (
    <main class="wrap">
      <header>
        <h1>Cave Talk</h1>
        <svg class="scrawl" viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3 8 C 25 2, 40 13, 65 7 S 105 3, 130 8 S 180 13, 205 6 S 245 4, 257 8" fill="none" stroke="#e3a233" stroke-width="4" stroke-linecap="round" />
        </svg>
        <p class="tag">Say the word with small words.</p>
      </header>

      <section class={low ? "slab low" : "slab"} aria-label="Game">
        {phase.name === "idle" && <Idle category={category} secs={secs} again={phase.again} onStart={start} />}
        {phase.name === "play" && (
          <Play
            word={round.word}
            turn={round.turn}
            score={round.log.filter((a) => a.got).length}
            categoryLabel={CATEGORIES.find(([value]) => value === category)![1]}
            secs={secs}
            msLeft={msLeft}
            onAnswer={answer}
            onDone={() => setPhase({ name: "over", timeUp: false })}
          />
        )}
        {phase.name === "over" && (
          <Over log={round.log} timeUp={phase.timeUp} secs={secs} onNext={() => setPhase({ name: "idle", again: true })} />
        )}
      </section>

      <section class="setup">
        <Chips legend="Kind of word" options={CATEGORIES} value={category} disabled={playing} onChange={change(setCategory)} />
        <Chips legend="Time" options={TIMES} value={secs} disabled={playing} onChange={change(setSecs)} />
      </section>

      <section class="rules">
        <h2>How to play</h2>
        <ol>
          <li>One of you gets a word. Keep it in your head.</li>
          <li>Get the rest to say it. Use short words, one beat each.</li>
          <li>No part of the word. No hand signs.</li>
          <li>Time runs out, pass the phone.</li>
        </ol>
      </section>
    </main>
  );
}
