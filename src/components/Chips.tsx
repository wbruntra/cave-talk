type Props<T> = {
  legend: string;
  options: [T, string][];
  value: T;
  disabled: boolean;
  onChange: (value: T) => void;
};

export function Chips<T extends string | number>({ legend, options, value, disabled, onChange }: Props<T>) {
  return (
    <fieldset disabled={disabled}>
      <legend class="kicker">{legend}</legend>
      <div class="chips">
        {options.map(([option, label]) => (
          <button key={option} type="button" class="chip" aria-pressed={option === value} onClick={() => onChange(option)}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
