import type { CSSProperties, ReactNode } from "react";

const EYE = "#07090f";
const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

type Animal = {
  name: string;
  /** Drawn width in px; height follows. */
  size: number;
  /** Seconds per half stride: smaller is a quicker gallop. */
  step: number;
  leg: string;
  farLeg: string;
  legWidth?: number;
  tail: ReactNode;
  body: ReactNode;
};

// All drawn facing right on a 64 x 40 grid, with hips near (19, 22) and shoulders near (41, 22).
// Add or remove an entry and the spacing between animals adjusts by itself.
const ANIMALS: Animal[] = [
  {
    name: "cat",
    size: 33,
    step: 0.22,
    leg: "#f59e0b",
    farLeg: "#b45309",
    tail: <path d="M15 17C7 18 8 7 2 7" {...round} stroke="#f59e0b" strokeWidth={4} />,
    body: (
      <>
        <path d="M13 18C17 11 36 12 44 12c6 1 5 11-1 12-8 2-18 2-25 1-6 0-7-4-5-7Z" fill="#f59e0b" />
        <path d="M22 13v5M28 12.5v5M34 12.5v5" {...round} stroke="#b45309" strokeWidth={2} />
        <path d="M44.5 8 45 0l5 4 5.5-3.5L56 8Z" fill="#f59e0b" />
        <circle cx={50} cy={11} r={7.5} fill="#f59e0b" />
        <circle cx={52.5} cy={10} r={1.3} fill={EYE} />
        <circle cx={57} cy={12.5} r={1.1} fill="#fb7185" />
      </>
    ),
  },
  {
    name: "rabbit",
    size: 29,
    step: 0.19,
    leg: "#e5e7eb",
    farLeg: "#9ca3af",
    tail: <circle cx={11} cy={17} r={4} fill="#fff" />,
    body: (
      <>
        <path d="M12 20C13 10 32 9 42 14c6 2 5 9-1 10-8 2-17 2-23 1-5 0-7-2-6-5Z" fill="#e5e7eb" />
        <path d="M47 9 42-3M51 8 49-4" {...round} stroke="#e5e7eb" strokeWidth={4.5} />
        <path d="M46 6 42.5-2M50.5 5 49-3" {...round} stroke="#fda4af" strokeWidth={1.6} />
        <circle cx={49} cy={13} r={6.5} fill="#e5e7eb" />
        <circle cx={51.5} cy={12} r={1.3} fill={EYE} />
        <circle cx={55.5} cy={14} r={1.1} fill="#fb7185" />
      </>
    ),
  },
  {
    name: "elephant",
    size: 40,
    step: 0.34,
    leg: "#94a3b8",
    farLeg: "#64748b",
    legWidth: 6.5,
    tail: <path d="M11 14C6 16 7 21 5 24" {...round} stroke="#64748b" strokeWidth={2} />,
    body: (
      <>
        <path d="M10 17C10 5 36 4 44 9c5 3 4 14-2 16-8 2-19 2-26 1-5-1-6-5-6-9Z" fill="#94a3b8" />
        <path d="M55 12c5 3 1 11 6 13" {...round} stroke="#94a3b8" strokeWidth={4.5} />
        <path d="m54 17 4 2.5" {...round} stroke="#f8fafc" strokeWidth={2} />
        <circle cx={50} cy={10} r={8} fill="#94a3b8" />
        <ellipse cx={44.5} cy={10.5} rx={5.5} ry={7.5} fill="#64748b" />
        <circle cx={53.5} cy={8.5} r={1.2} fill={EYE} />
      </>
    ),
  },
  {
    name: "dog",
    size: 34,
    step: 0.22,
    leg: "#c08457",
    farLeg: "#7c4a2a",
    tail: <path d="M15 17C10 15 9 10 7 6" {...round} stroke="#c08457" strokeWidth={4} />,
    body: (
      <>
        <path d="M13 18C17 12 36 13 44 13c6 1 5 10-1 11-8 2-18 2-25 1-6 0-7-4-5-7Z" fill="#c08457" />
        <path d="m44 15 5 4" {...round} stroke="#ef4444" strokeWidth={3} />
        <circle cx={50} cy={10} r={7} fill="#c08457" />
        <rect x={52} y={9} width={10} height={6.5} rx={3.2} fill="#e0b48c" />
        <circle cx={61} cy={10.5} r={1.6} fill="#1f2937" />
        <circle cx={52.5} cy={7.5} r={1.3} fill={EYE} />
        <path d="M47 3c-5 1-6 9-3 12 4 0 5-7 5-11Z" fill="#7c4a2a" />
      </>
    ),
  },
  {
    name: "fox",
    size: 34,
    step: 0.2,
    leg: "#9a3412",
    farLeg: "#6b2410",
    legWidth: 3.5,
    tail: (
      <>
        <path d="M16 17C8 19 2 15-4 10c0 9 9 16 19 13Z" fill="#ea580c" />
        <path d="M-4 10c0 4 1.5 7 4 9 1.5-2 1.5-4 1-6Z" fill="#fff7ed" />
      </>
    ),
    body: (
      <>
        <path d="M13 18C17 12 36 13 44 12c6 1 5 11-1 12-8 1-18 2-25 1-6 0-7-4-5-7Z" fill="#ea580c" />
        <path d="M43.5 7 44-3l5 6 5-5 1 9Z" fill="#ea580c" />
        <path d="M43 12c0-9 9-9 13-4l7 6c-6 4-20 6-20-2Z" fill="#ea580c" />
        <path d="M47 17c3-3 9-4 16-3-5 4-11 5-16 3Z" fill="#fff7ed" />
        <circle cx={52.5} cy={9.5} r={1.3} fill={EYE} />
        <circle cx={62.5} cy={14} r={1.4} fill="#1f2937" />
      </>
    ),
  },
  {
    name: "horse",
    size: 36,
    step: 0.24,
    leg: "#a16207",
    farLeg: "#713f12",
    tail: <path d="M14 15C6 13 6 21 1 25" {...round} stroke="#fde68a" strokeWidth={4.5} />,
    body: (
      <>
        <path d="M13 16C17 11 32 12 42 11c6 1 5 12-1 13-8 2-17 2-23 1-6 0-7-5-5-9Z" fill="#a16207" />
        <path d="M35 14 45-3l9 6-7 17Z" fill="#a16207" />
        <path d="m47-2 1-6 4 5Z" fill="#a16207" />
        <path d="M45-3c6-2 10 3 15 7 2 3-1 5-4 5-5 0-9-2-12-5Z" fill="#a16207" />
        <path d="M46-4C41 0 40 7 35 12" {...round} stroke="#fde68a" strokeWidth={4} />
        <circle cx={51.5} cy={1} r={1.2} fill={EYE} />
      </>
    ),
  },
  {
    name: "panda",
    size: 35,
    step: 0.28,
    leg: "#475569",
    farLeg: "#334155",
    legWidth: 6,
    tail: <circle cx={11} cy={17} r={3} fill="#f8fafc" />,
    body: (
      <>
        <path d="M11 18C12 7 34 7 43 11c5 2 5 12-1 14-8 2-18 2-24 1-5-1-7-4-7-8Z" fill="#f8fafc" />
        <path d="M37 10c4 0 7 1 8 5 0 5-2 9-6 10-3-4-4-10-2-15Z" fill="#475569" />
        <circle cx={45} cy={3.5} r={3.2} fill="#475569" />
        <circle cx={55} cy={3.5} r={3.2} fill="#475569" />
        <circle cx={50} cy={10.5} r={8} fill="#f8fafc" />
        <ellipse cx={53} cy={9.5} rx={2.4} ry={3} fill="#475569" />
        <circle cx={53.5} cy={9} r={1} fill="#fff" />
        <circle cx={57.5} cy={12.5} r={1.3} fill="#1f2937" />
      </>
    ),
  },
];

/** A parade of animals running along the nav bar, small enough to stay below the link text. Decoration only; animated in globals.css. */
export function RunningAnimals() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden">
      {ANIMALS.map((a, i) => (
        <div
          key={a.name}
          className="animal-run absolute bottom-0 left-0 hidden"
          style={{ "--place": i / ANIMALS.length, "--step": `${a.step}s` } as CSSProperties}
        >
          <svg viewBox="0 0 64 40" width={a.size} height={(a.size * 40) / 64} className="block overflow-visible">
            {/* Far legs first so they sit behind the body */}
            <g {...round} stroke={a.farLeg} strokeWidth={a.legWidth ?? 4}>
              <path d="M20 22l-1 8 3 7" className="animal-leg animal-hind animal-far" />
              <path d="M40 22l1 8-2 7" className="animal-leg animal-front animal-far" />
            </g>
            <g className="animal-body">
              <g className="animal-tail">{a.tail}</g>
              {a.body}
            </g>
            <g {...round} stroke={a.leg} strokeWidth={a.legWidth ?? 4}>
              <path d="M18 22l-1 8 3 7" className="animal-leg animal-hind" />
              <path d="M42 22l1 8-2 7" className="animal-leg animal-front" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
