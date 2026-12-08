"use client";

import { Portrait } from "./StoryParts";
import type { T } from "./stories";
import styles from "./page.module.scss";

// About as a left-to-right process: me, define the problem, the agent factory, the outcome.
// Illustrations are hand-drawn-style line art: ink strokes, coral highlights, one shared wobble filter.

const CHAIN = ["intake", "spec", "build", "review", "approve"] as const;
const VALUES = ["admin", "costs", "trust"] as const;

export const ORANGE = "#ff7f50";
export const ink = { stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
export const coral = { ...ink, stroke: ORANGE } as const;

function Wobble() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.svgDefs}>
      <filter id="about-wobble">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="3.5" />
      </filter>
    </svg>
  );
}

function Whiteboard() {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g filter="url(#about-wobble)">
        {/* board and stand */}
        <path {...ink} d="M28 20 Q100 16 172 21 Q175 60 171 104 Q100 108 29 103 Q25 60 28 20 Z" />
        <path {...ink} d="M62 104 L48 140 M138 104 L152 140 M100 106 L100 132" />
        {/* question mark */}
        <path {...ink} strokeWidth={4} d="M52 46 Q54 32 68 33 Q82 35 79 48 Q76 57 66 60 L66 70" />
        <circle cx="66" cy="82" r="2.5" fill="currentColor" />
        {/* scribbles */}
        <path {...ink} strokeWidth={2} d="M96 40 Q110 37 124 41 M96 52 Q106 50 116 53" />
        {/* sticky notes */}
        <path {...coral} d="M134 30 L160 31 L159 55 L133 54 Z" />
        <path {...coral} strokeWidth={2} d="M139 39 L153 39 M139 46 L150 46" />
        <path {...coral} d="M96 66 L120 64 L122 88 L97 90 Z" />
        {/* lightbulb */}
        <path {...ink} d="M146 76 Q146 64 157 64 Q168 65 167 77 Q166 84 161 88 L153 88 Q147 84 146 76 Z" />
        <path {...ink} strokeWidth={2} d="M153 93 L161 93" />
        <path {...coral} strokeWidth={2.5} d="M157 56 L157 50 M172 66 L177 62 M142 66 L137 62 M174 79 L180 80" />
      </g>
    </svg>
  );
}

// Also the AI factory gear card's hover art; given a `filterId` it brings its own wobble filter.
export function Factory({ filterId }: { filterId?: string }) {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      {filterId && (
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="3.5" />
        </filter>
      )}
      <g filter={`url(#${filterId ?? "about-wobble"})`}>
        {/* smoke */}
        <path {...coral} strokeWidth={2.5} d="M148 18 Q141 12 148 7 Q156 3 160 9 M162 26 Q170 20 176 25" />
        {/* chimney and building with a saw-tooth roof */}
        <path {...ink} d="M140 66 L141 30 L156 30 L156 60" />
        <path {...ink} d="M24 100 L25 62 L52 44 L52 62 L80 44 L80 62 L108 44 L108 62 L172 62 L172 100" />
        <path {...ink} strokeWidth={2.5} d="M118 74 L132 74 L132 86 L118 86 Z M144 74 L158 74 L158 86 L144 86 Z" />
        {/* conveyor belt */}
        <path {...ink} d="M14 118 Q100 115 186 118 M14 134 Q100 137 186 134" />
        <path {...ink} d="M14 118 Q6 126 14 134 M186 118 Q194 126 186 134" />
        <circle {...ink} strokeWidth={2} cx="40" cy="126" r="4" />
        <circle {...ink} strokeWidth={2} cx="100" cy="126" r="4" />
        <circle {...ink} strokeWidth={2} cx="160" cy="126" r="4" />
        {/* little agent robots on the belt */}
        <path {...ink} d="M36 116 L37 94 L59 95 L58 116" />
        <path {...ink} strokeWidth={2} d="M47 94 L47 87" />
        <circle cx="47" cy="85" r="2.5" fill={ORANGE} />
        <circle cx="43" cy="103" r="2" fill="currentColor" />
        <circle cx="52" cy="103" r="2" fill="currentColor" />
        <path {...coral} strokeWidth={2} d="M43 109 Q47 112 52 109" />
        <path {...ink} d="M90 116 L91 98 L111 98 L110 116" />
        <path {...ink} strokeWidth={2} d="M100 98 L100 91" />
        <circle cx="100" cy="89" r="2.5" fill={ORANGE} />
        <circle cx="96" cy="106" r="2" fill="currentColor" />
        <circle cx="105" cy="106" r="2" fill="currentColor" />
        {/* a finished box */}
        <path {...coral} d="M144 116 L145 100 L166 100 L165 116 Z M144 106 L166 106" />
      </g>
    </svg>
  );
}

function Rocket() {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g filter="url(#about-wobble)">
        {/* body, window and fins */}
        <path {...ink} d="M100 12 Q122 34 120 86 L80 86 Q78 34 100 12 Z" />
        <circle {...coral} cx="100" cy="50" r="9" />
        <path {...ink} d="M80 66 L62 92 L81 86 M120 66 L138 92 L119 86" />
        {/* flame */}
        <path {...coral} d="M88 92 Q90 112 100 126 Q110 112 112 92" />
        <path {...coral} strokeWidth={2.5} d="M96 96 Q98 106 100 112 Q102 106 104 96" />
        {/* stars and speed lines */}
        <path {...ink} strokeWidth={2.5} d="M38 30 L38 42 M32 36 L44 36 M160 52 L160 62 M155 57 L165 57" />
        <path {...ink} strokeWidth={2} d="M56 108 L56 128 M144 108 L144 124 M70 118 L70 140 M130 118 L130 138" />
        <circle cx="160" cy="24" r="2.5" fill={ORANGE} />
        <circle cx="44" cy="80" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

export default function AboutProcess({ t }: { t: T }) {
  return (
    <>
      <Wobble />
      <ol className={styles.process}>
        <li className={styles.step}>
          <span className={styles.stepArt}>
            <Portrait alt={t("home2.about.photoAlt")} sizes="220px" className={styles.stepPortrait} />
          </span>
          <span className={styles.stepBody}>
            <span className={styles.stepTitle}>{t("home2.about.process.me")}</span>
          </span>
        </li>
        <li className={styles.step}>
          <span className={styles.stepArt}>
            <Whiteboard />
          </span>
          <span className={styles.stepBody}>
            <span className={styles.stepTitle}>{t("home2.about.process.define")}</span>
          </span>
        </li>
        <li className={styles.step}>
          <span className={styles.stepArt}>
            <Factory />
          </span>
          <span className={styles.stepBody}>
            <span className={styles.stepTitle}>{t("home2.about.process.solve")}</span>
            <span className={styles.chain}>
              {CHAIN.map((id) => (
                <span key={id}>{t(`home2.about.process.chain.${id}`)}</span>
              ))}
            </span>
          </span>
        </li>
        <li className={styles.step}>
          <span className={styles.stepArt}>
            <Rocket />
          </span>
          <span className={styles.stepBody}>
            <span className={styles.stepTitle}>{t("home2.about.process.outcome")}</span>
            <span className={styles.stepTags}>
              {VALUES.map((id) => (
                <span key={id}>{t(`home2.about.process.value.${id}`)}</span>
              ))}
            </span>
          </span>
        </li>
      </ol>
    </>
  );
}
