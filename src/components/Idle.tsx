import { useEffect, useRef } from "preact/hooks";
import { CATEGORIES, type Category } from "../words.ts";

type Props = {
  category: Category;
  secs: number;
  /** True once a round has been played. */
  again: boolean;
  onStart: () => void;
};

export function Idle({ category, secs, again, onStart }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const label = CATEGORIES.find(([value]) => value === category)![1];

  useEffect(() => {
    if (again) button.current!.focus({ preventScroll: true });
  }, []);

  return (
    <div class="view v-idle">
      <p class="kicker">{again ? "Next up. Pass the phone." : "Your word waits"}</p>
      <p class="big-q" aria-hidden="true">?</p>
      <button class="btn" type="button" ref={button} onClick={onStart}>
        {again ? "Start round" : "Get word"}
      </button>
      <p>
        {secs ? `${secs} sec. ` : "No timer. "}
        {category === "all" ? "Every kind of word." : `${label} words.`}
        {secs ? " The clock starts when you tap." : ""}
      </p>
    </div>
  );
}
