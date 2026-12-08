import type { ReactNode } from "react";

import { coral, Factory, ink, ORANGE } from "./AboutProcess";

// Hand-drawn line art for the Gear cards, revealed on hover. Same style as the About illustrations:
// round caps, text-colour ink, orange highlights and a wobble filter (one per drawing, so each SVG
// stands alone).

const PAPER = "var(--paper)";

export type GearId = "workstation" | "factory" | "skills" | "evals";

export function Drawing({ id, children }: { id: string; children: ReactNode }) {
  const filter = `gear-wobble-${id}`;
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <filter id={filter}>
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="3.5" />
      </filter>
      <g filter={`url(#${filter})`}>{children}</g>
    </svg>
  );
}

// Fan blades: five curved strokes from the hub out to the rim.
const polar = (cx: number, cy: number, r: number, a: number) =>
  `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;

function fanBlades(cx: number, cy: number, r: number, turn: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const a = turn + (i * 2 * Math.PI) / 5;
    return `M${polar(cx, cy, 7, a)} Q${polar(cx, cy, r * 0.75, a + 0.35)} ${polar(cx, cy, r - 2, a + 1.05)}`;
  }).join(" ");
}

const FANS = [
  { cx: 58, turn: 0.2 },
  { cx: 104, turn: 1.1 },
  { cx: 150, turn: 0.6 },
];

/** A dual-slot graphics card from the fan side: three fans, backplate edge, PCIe fingers, bracket. */
function Gpu() {
  return (
    <Drawing id="workstation">
      {/* backplate edge behind the shroud (the card's thickness) */}
      <path {...ink} strokeWidth={2} d="M36 34 L42 26 L184 27 L188 33 M184 27 L185 92 L180 100" />
      {/* shroud */}
      <path {...ink} d="M36 34 Q110 31 180 34 Q183 66 180 100 Q110 103 36 100 Q33 66 36 34 Z" />
      {/* fans */}
      {FANS.map(({ cx, turn }) => (
        <g key={cx}>
          <circle {...ink} cx={cx} cy="67" r="21" />
          <path {...ink} strokeWidth={2} d={fanBlades(cx, 67, 21, turn)} />
          <circle {...coral} strokeWidth={2.5} cx={cx} cy="67" r="5" />
        </g>
      ))}
      {/* power connector and cable on top */}
      <path {...coral} strokeWidth={2.5} d="M150 27 L151 19 L170 19 L170 27 M155 19 L155 23 M160 19 L160 23 M165 19 L165 23" />
      <path {...coral} strokeWidth={2.5} d="M160 19 Q162 8 178 8 Q192 8 194 2" />
      {/* PCIe connector with gold fingers and the key notch */}
      <path {...ink} d="M58 100 L59 113 L76 113 L76 104 L82 104 L82 113 L140 112 L140 100" />
      <path {...coral} strokeWidth={2} d="M64 104 L64 110 M70 104 L70 110 M88 104 L88 110 M94 104 L94 110 M100 104 L100 110 M106 104 L106 110 M112 104 L112 110 M118 104 L118 110 M124 104 L124 110 M130 104 L130 110" />
      {/* dual-slot bracket with vents and ports */}
      <path {...ink} d="M30 18 L20 18 L21 128 L28 136 L30 128 L30 18" />
      <path {...ink} strokeWidth={2} d="M24 30 L24 52 M24 60 L24 82 M27 30 L27 52 M27 60 L27 82" />
      <path {...ink} strokeWidth={2} d="M23 92 L28 92 L28 100 L23 100 Z M23 108 L28 108 L28 116 L23 116 Z" />
      {/* a little heat */}
      <path {...coral} strokeWidth={2} d="M80 132 Q76 126 81 121 M104 136 Q100 130 105 125 M128 132 Q124 126 129 121" />
    </Drawing>
  );
}

/** A fanned stack of skill cards, the front one with a lightning bolt. */
function Skills() {
  return (
    <Drawing id="skills">
      {/* back cards, then the front one; paper fill so each hides the card behind it */}
      <path {...ink} fill={PAPER} d="M46 44 L96 28 L120 112 L70 128 Z" />
      <path {...ink} fill={PAPER} d="M66 32 L118 24 L130 110 L78 118 Z" />
      <path {...ink} fill={PAPER} d="M84 22 Q118 20 150 23 Q152 74 149 126 Q117 128 85 125 Q82 74 84 22 Z" />
      <path {...coral} d="M122 34 L101 72 L116 72 L106 110 L134 64 L118 64 L128 34 Z" />
      <path {...ink} strokeWidth={2} d="M93 32 L106 32 M93 116 L112 116 M93 108 L104 108" />
      {/* puzzle piece snapping on */}
      <path
        {...ink}
        strokeWidth={2.5}
        d="M158 84 L170 84 Q168 76 175 76 Q182 76 180 84 L192 84 L192 96 Q184 94 184 101 Q184 108 192 106 L192 118 L158 118 Z"
      />
      {/* sparks */}
      <path {...coral} strokeWidth={2.5} d="M166 46 L166 58 M160 52 L172 52 M44 92 L38 98 M48 102 L40 106" />
      <circle cx="172" cy="30" r="2.5" fill={ORANGE} />
      <circle cx="30" cy="68" r="2" fill="currentColor" />
    </Drawing>
  );
}

/** A clipboard checklist with ticks next to a score gauge reading high. */
function Evals() {
  return (
    <Drawing id="evals">
      {/* clipboard */}
      <path {...ink} d="M28 24 Q68 21 108 24 Q110 80 107 136 Q68 139 29 136 Q26 80 28 24 Z" />
      <path {...coral} d="M52 26 L53 14 L83 14 L84 26 Z" />
      {/* rows: box, tick, line */}
      {[42, 66, 90].map((y) => (
        <g key={y}>
          <path {...ink} strokeWidth={2.5} d={`M40 ${y} L52 ${y} L52 ${y + 12} L40 ${y + 12} Z`} />
          <path {...coral} d={`M42 ${y + 5} L46 ${y + 10} L56 ${y - 4}`} />
          <path {...ink} strokeWidth={2} d={`M62 ${y + 6} Q78 ${y + 4} 96 ${y + 6}`} />
        </g>
      ))}
      <path {...ink} strokeWidth={2.5} d="M40 114 L52 114 L52 126 L40 126 Z" />
      <path {...ink} strokeWidth={2} d="M62 120 Q74 118 86 120" />
      {/* gauge */}
      <path {...ink} d="M126 104 Q126 70 158 68 Q190 70 190 104" />
      <path {...ink} strokeWidth={2} d="M132 94 L138 96 M140 79 L145 83 M158 74 L158 80 M176 79 L171 83" />
      <path {...coral} strokeWidth={4} d="M178 84 Q186 92 187 104" />
      <path {...coral} d="M158 104 L179 82" />
      <circle cx="158" cy="104" r="4" fill={ORANGE} />
      <path {...ink} strokeWidth={2} d="M130 116 Q158 113 186 116" />
      {/* sparkle for a passing score */}
      <path {...coral} strokeWidth={2.5} d="M180 30 L180 44 M173 37 L187 37" />
    </Drawing>
  );
}

export const gearArt: Record<GearId, ReactNode> = {
  workstation: <Gpu />,
  factory: <Factory filterId="gear-wobble-factory" />,
  skills: <Skills />,
  evals: <Evals />,
};
