const MAX = 40;
const WOBBLE = [[0, 1], [1, -1], [-1, 0], [1, 1]];

function strokes(count: number): string {
  let d = "";
  for (let i = 0; i < Math.min(count, 4); i++) {
    const x = 5 + i * 8;
    const [top, bottom] = WOBBLE[i];
    d += `M${x + top} 3 L${x - bottom} 27 `;
  }
  if (count === 5) d += "M1 21 L33 8";
  return d;
}

/** The score as tally marks, in groups of five. */
export function Tally({ count }: { count: number }) {
  const shown = Math.min(count, MAX);
  const groups = Array.from({ length: Math.ceil(shown / 5) }, (_, g) => Math.min(5, shown - g * 5));

  return (
    <div class="tally" aria-hidden="true">
      {groups.map((size, i) => (
        <svg key={i} viewBox="0 0 34 30">
          <path d={strokes(size)} />
        </svg>
      ))}
      {count > MAX && <span class="more">+{count - MAX}</span>}
    </div>
  );
}
