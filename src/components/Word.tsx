import { useLayoutEffect, useRef } from "preact/hooks";

/** Shrinks the word until it fits the fixed stage both across and down. */
function fit(el: HTMLElement) {
  const maxHeight = el.parentElement!.clientHeight;
  let size = 76;
  el.style.fontSize = `${size}px`;
  while (size > 16 && (el.scrollHeight > maxHeight || el.scrollWidth > el.clientWidth)) {
    size -= 2;
    el.style.fontSize = `${size}px`;
  }
}

/** Give each new word its own key so the stamp animation replays. */
export function Word({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current!;
    const refit = () => fit(el);
    refit();
    document.fonts.ready.then(refit);
    window.addEventListener("resize", refit);
    return () => window.removeEventListener("resize", refit);
  }, [text]);

  return (
    <h2 class="word stamp" ref={ref}>
      {text}
    </h2>
  );
}
