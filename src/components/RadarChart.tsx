import { STAT_LABEL, type Stats } from "@/lib/metrics";

export interface RadarSeries {
  label: string;
  color: string;
  stats: Stats;
}

const KEYS = Object.keys(STAT_LABEL) as (keyof Stats)[];

/** Gráfico radar em SVG puro (sem bibliotecas), acessível via tabela oculta. */
export function RadarChart({ series, size = 320 }: { series: RadarSeries[]; size?: number }) {
  const c = size / 2;
  const R = c - 54;
  const angle = (i: number) => (Math.PI * 2 * i) / KEYS.length - Math.PI / 2;
  const point = (i: number, v: number) => [c + Math.cos(angle(i)) * R * (v / 100), c + Math.sin(angle(i)) * R * (v / 100)];
  return (
    <figure className="w-full">
      <svg viewBox={`-50 0 ${size + 100} ${size}`} className="mx-auto w-full max-w-[420px]" role="img" aria-label={`Gráfico radar: ${series.map((s) => s.label).join(", ")}`}>
        {[20, 40, 60, 80, 100].map((lvl) => (
          <polygon
            key={lvl}
            points={KEYS.map((_, i) => point(i, lvl).join(",")).join(" ")}
            fill={lvl === 100 ? "var(--bg-soft)" : "none"}
            stroke="var(--line)"
            strokeWidth={1}
          />
        ))}
        {KEYS.map((k, i) => {
          const [x, y] = point(i, 100);
          const [lx, ly] = point(i, 124);
          return (
            <g key={k}>
              <line x1={c} y1={c} x2={x} y2={y} stroke="var(--line)" />
              <text
                x={lx}
                y={ly}
                textAnchor={Math.abs(lx - c) < 4 ? "middle" : lx > c ? "start" : "end"}
                dominantBaseline="middle"
                className="fill-[var(--muted)] text-[11px] font-semibold"
              >
                {STAT_LABEL[k]}
              </text>
            </g>
          );
        })}
        {series.map((s, si) => (
          <g key={s.label} style={{ animationDelay: `${si * 120}ms` }} className="animate-rise">
            <polygon
              points={KEYS.map((k, i) => point(i, Math.max(4, s.stats[k])).join(",")).join(" ")}
              fill={s.color}
              fillOpacity={series.length > 1 ? 0.16 : 0.28}
              stroke={s.color}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            {KEYS.map((k, i) => {
              const [x, y] = point(i, Math.max(4, s.stats[k]));
              return <circle key={k} cx={x} cy={y} r={3.5} fill={s.color} />;
            })}
          </g>
        ))}
      </svg>
      <table className="sr-only">
        <caption>Notas de 0 a 100</caption>
        <thead>
          <tr>
            <th>Moto</th>
            {KEYS.map((k) => (
              <th key={k}>{STAT_LABEL[k]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {series.map((s) => (
            <tr key={s.label}>
              <th>{s.label}</th>
              {KEYS.map((k) => (
                <td key={k}>{s.stats[k]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {series.length > 1 && (
        <figcaption className="mt-3 flex flex-wrap justify-center gap-4 text-sm">
          {series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-2">
              <span className="size-3 rounded-full" style={{ background: s.color }} /> {s.label}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
