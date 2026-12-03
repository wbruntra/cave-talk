import { useState } from "preact/hooks";
import { SPANISH } from "../spanish.ts";
import type { WordText } from "../words.ts";

/** An info button that shows the word in Spanish. Key it by turn so each new word starts hidden. */
export function Translation({ word }: { word: WordText }) {
  const [open, setOpen] = useState(false);

  return (
    <div class="translation">
      <button
        type="button"
        class="info"
        aria-label="Spanish translation / Traducción al español"
        aria-pressed={open}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 11 L12 17 M12 7 L12 7.01" />
        </svg>
      </button>
      <p lang="es" aria-live="polite">{open ? SPANISH[word] : ""}</p>
    </div>
  );
}
