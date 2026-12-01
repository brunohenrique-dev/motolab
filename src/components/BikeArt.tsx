import type { Category } from "@/data/types";

interface Shape {
  r: number; // raio da roda
  rearX: number;
  frontX: number;
  /** Pintura principal (cor da marca). */
  body: string[];
  /** Partes escuras (banco, carenagem interna). */
  dark: string[];
  /** Vidro / para-brisa. */
  glass?: string;
  fork: [number, number]; // topo do garfo (x, y)
  bar: string; // guidão
  exhaust: string;
  engine?: string;
  headlight: [number, number, number];
  knobby?: boolean;
}

const GROUND = 214;

const SHAPES: Record<Category, Shape> = {
  street: {
    r: 42, rearX: 98, frontX: 302,
    body: [
      "M186 120 Q206 92 258 98 L262 118 Q232 132 186 132 Z",
      "M96 122 L186 118 L178 142 L122 144 Z",
    ],
    dark: ["M118 118 L188 112 L188 122 L124 126 Z"],
    fork: [262, 92], bar: "M256 90 L240 74", headlight: [282, 106, 11],
    exhaust: "M178 186 Q150 186 112 168", engine: "M152 140 h62 v44 h-62 Z",
  },
  naked: {
    r: 43, rearX: 100, frontX: 300,
    body: [
      "M180 116 Q196 84 254 92 L262 114 Q230 132 180 130 Z",
      "M92 112 L176 116 L170 134 Q130 132 100 124 Z",
    ],
    dark: ["M112 110 L182 108 L180 118 L118 120 Z"],
    fork: [260, 88], bar: "M252 86 L232 78", headlight: [280, 104, 12],
    exhaust: "M170 190 Q214 194 226 178", engine: "M150 136 h70 v48 h-70 Z",
  },
  esportiva: {
    r: 42, rearX: 100, frontX: 302,
    body: [
      "M150 124 Q182 88 246 86 Q284 86 300 112 Q298 140 266 160 L196 182 Q168 172 150 150 Z",
      "M84 104 L172 110 L160 128 L106 122 Z",
    ],
    dark: ["M108 104 L176 106 L170 114 L112 114 Z", "M196 150 L260 140 L240 166 L200 176 Z"],
    glass: "M246 86 Q268 70 286 84 Q276 92 262 94 Z",
    fork: [262, 92], bar: "M256 92 L236 92", headlight: [292, 112, 7],
    exhaust: "M128 168 L96 150",
  },
  trail: {
    r: 46, rearX: 96, frontX: 306,
    body: [
      "M184 110 Q204 82 258 88 L264 108 Q232 124 184 124 Z",
      "M80 100 L184 108 L176 128 L118 126 Z",
      "M286 74 Q306 72 318 88 L296 92 Z",
    ],
    dark: ["M108 98 L190 100 L188 110 L114 112 Z"],
    fork: [264, 76], bar: "M258 74 L236 62", headlight: [278, 96, 9],
    exhaust: "M186 112 Q140 112 108 122", engine: "M156 132 h56 v44 h-56 Z", knobby: true,
  },
  bigtrail: {
    r: 45, rearX: 98, frontX: 304,
    body: [
      "M172 108 Q196 70 262 78 L276 112 Q232 134 172 128 Z",
      "M80 102 L176 108 L168 128 L112 126 Z",
      "M262 78 Q292 76 300 106 L276 112 Z",
    ],
    dark: ["M104 98 L184 100 L182 112 L110 112 Z", "M62 106 h40 v30 h-40 Z"],
    glass: "M258 76 Q270 44 288 46 L292 76 Z",
    fork: [270, 80], bar: "M262 74 L238 66", headlight: [290, 100, 8],
    exhaust: "M172 184 Q130 180 104 150", engine: "M148 132 h76 v50 h-76 Z", knobby: true,
  },
  custom: {
    r: 42, rearX: 92, frontX: 312,
    body: [
      "M176 124 Q196 98 248 106 L250 126 Q216 136 176 136 Z",
      "M74 128 Q92 106 130 116 L132 132 L84 138 Z",
    ],
    dark: ["M118 124 Q150 112 182 124 L178 136 L122 138 Z"],
    fork: [256, 92], bar: "M252 92 Q236 64 222 74", headlight: [270, 106, 12],
    exhaust: "M190 194 L82 186", engine: "M156 142 l22 -16 l22 16 l-10 44 h-24 Z",
  },
  scooter: {
    r: 34, rearX: 108, frontX: 296,
    body: [
      "M80 150 Q78 112 128 108 L196 106 Q214 106 214 128 L216 168 Q170 176 112 172 Z",
      "M234 70 Q258 66 266 80 L282 176 Q260 178 246 168 L222 172 L214 128 Q218 100 234 70 Z",
    ],
    dark: ["M118 102 Q160 90 204 98 L200 108 L122 112 Z", "M216 168 L246 168 L240 184 L190 184 Z"],
    glass: "M236 70 Q244 40 262 38 L266 74 Z",
    fork: [258, 80], bar: "M260 72 L238 64", headlight: [270, 92, 7],
    exhaust: "M118 184 L80 178",
  },
  cub: {
    r: 38, rearX: 104, frontX: 300,
    body: [
      "M86 140 Q84 112 124 110 L194 112 L198 132 Q150 156 106 156 Z",
      "M228 72 Q250 70 258 84 L282 168 Q266 172 258 162 L230 160 Q238 112 228 72 Z",
    ],
    dark: ["M118 104 Q156 96 196 104 L194 114 L122 116 Z"],
    fork: [256, 80], bar: "M256 74 L236 66", headlight: [264, 90, 8],
    exhaust: "M170 180 Q130 186 96 176", engine: "M160 146 h50 v32 h-50 Z",
  },
};

function Wheel({ cx, r, knobby }: { cx: number; r: number; knobby?: boolean }) {
  const cy = GROUND - r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#16181d" strokeWidth={knobby ? 13 : 11} />
      {knobby && (
        <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke="#16181d" strokeWidth={4} strokeDasharray="4 5" />
      )}
      <circle cx={cx} cy={cy} r={r - 9} fill="none" stroke="var(--art-rim)" strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={r * 0.42} fill="none" stroke="var(--art-metal)" strokeWidth={3} opacity={0.8} />
      <circle cx={cx} cy={cy} r={5} fill="var(--art-metal)" />
    </g>
  );
}

/** Definições SVG compartilhadas (renderizadas uma vez no layout). */
export function BikeArtDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="bike-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BikeArt({
  category,
  color,
  className,
  title,
}: {
  category: Category;
  color: string;
  className?: string;
  title?: string;
}) {
  const s = SHAPES[category];
  const rearY = GROUND - s.r;
  const frontY = GROUND - s.r;
  const pivot = { x: (s.rearX + s.frontX) / 2 - 40, y: rearY - 22 };
  return (
    <svg
      viewBox="36 24 336 204"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      <ellipse cx={200} cy={GROUND + 6} rx={150} ry={8} fill="#000" opacity={0.18} />
      {/* balança traseira */}
      <path d={`M${s.rearX} ${rearY} L${pivot.x} ${pivot.y}`} stroke="var(--art-metal)" strokeWidth={9} strokeLinecap="round" />
      {/* garfo */}
      <path d={`M${s.frontX} ${frontY} L${s.fork[0]} ${s.fork[1]}`} stroke="var(--art-metal)" strokeWidth={8} strokeLinecap="round" />
      <Wheel cx={s.rearX} r={s.r} knobby={s.knobby} />
      <Wheel cx={s.frontX} r={s.r} knobby={s.knobby} />
      {/* quadro */}
      {category !== "scooter" && category !== "cub" && (
        <path
          d={`M${s.fork[0] - 4} ${s.fork[1] + 10} L${pivot.x + 40} ${pivot.y - 34} L${pivot.x} ${pivot.y}`}
          fill="none"
          stroke="#2b2f37"
          strokeWidth={8}
          strokeLinejoin="round"
        />
      )}
      {/* para-lama dianteiro */}
      {category !== "scooter" && (
        <path
          d={`M${s.frontX - s.r * 0.75} ${frontY - s.r * 0.55} A${s.r + 6} ${s.r + 6} 0 0 1 ${s.frontX + s.r * 0.8} ${frontY - s.r * 0.45}`}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.9}
        />
      )}
      {s.engine && <path d={s.engine} fill="#2a2e36" stroke="#3b414c" strokeWidth={2} />}
      <path d={s.exhaust} fill="none" stroke="var(--art-exhaust)" strokeWidth={9} strokeLinecap="round" />
      {s.body.map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
      {s.body.slice(0, 1).map((d, i) => (
        <path key={`h${i}`} d={d} fill="url(#bike-shine)" opacity={0.35} />
      ))}
      {s.dark.map((d, i) => (
        <path key={i} d={d} fill="#17191e" />
      ))}
      {s.glass && <path d={s.glass} fill="var(--art-glass)" opacity={0.75} />}
      <path d={s.bar} stroke="#17191e" strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx={s.headlight[0]} cy={s.headlight[1]} r={s.headlight[2]} fill="#fff7d6" stroke="#17191e" strokeWidth={3} />
    </svg>
  );
}
