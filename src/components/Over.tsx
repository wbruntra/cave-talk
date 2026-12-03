import { useEffect, useRef, useState } from "preact/hooks";
import { recordBest } from "../best.ts";
import { Tally } from "./Tally.tsx";

export type Answer = { word: string; got: boolean };

type Props = {
  log: Answer[];
  timeUp: boolean;
  secs: number;
  onNext: () => void;
};

function verdictFor(score: number): string {
  if (score === 0) return "Not one. Next time, chief.";
  if (score < 4) return "Not bad. Try for more.";
  if (score < 8) return "Good job, chief. The tribe cheers.";
  return "Big brain. The tribe will sing.";
}

export function Over({ log, timeUp, secs, onNext }: Props) {
  const score = log.filter((a) => a.got).length;
  // Recorded once, against the round length that was just played.
  const [prev] = useState(() => recordBest(secs, score));
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => button.current!.focus({ preventScroll: true }), []);

  return (
    <div class="view v-over">
      <p class="kicker">{timeUp ? "Time up" : "Round done"}</p>
      <h2>{score === 1 ? "1 word" : `${score} words`}</h2>
      <p class="verdict">{verdictFor(score)}</p>
      <div class="score">
        <Tally count={score} />
      </div>
      <p class="best">
        {score <= prev ? (
          <>Best for this time: <strong>{prev}</strong></>
        ) : (
          <><strong>New best</strong> for this time.</>
        )}
      </p>
      <div class="log-wrap">
        <ul class="log">
          {log.map((a, i) => (
            <li key={i} class={a.got ? "got" : "skip"}>
              <b>{a.got ? "Got" : "Skip"}</b>
              {a.word}
            </li>
          ))}
        </ul>
      </div>
      <button class="btn" type="button" ref={button} onClick={onNext}>Next round</button>
    </div>
  );
}
