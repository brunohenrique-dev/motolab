export function Nicknames({ names, size = "sm", max }: { names: string[]; size?: "sm" | "lg"; max?: number }) {
  const shown = max ? names.slice(0, max) : names;
  const rest = names.length - shown.length;
  const cls =
    size === "lg"
      ? "px-3 py-1 text-sm"
      : "px-2 py-0.5 text-[12px]";
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Apelidos populares">
      {shown.map((n) => (
        <li
          key={n}
          className={`rounded-full border border-accent/40 bg-accent/10 font-semibold text-accent ${cls}`}
        >
          “{n}”
        </li>
      ))}
      {rest > 0 && <li className={`rounded-full bg-bg-soft font-medium text-muted ${cls}`}>+{rest}</li>}
    </ul>
  );
}
