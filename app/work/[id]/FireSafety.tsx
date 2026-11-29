"use client";

import type { CSSProperties } from "react";

import { useLocale } from "@/components/LocaleProvider";

import styles from "./FireSafety.module.scss";

const GLASSES_POINTS = 4;
const PLATFORM_POINTS = 5;
const FINDINGS = [1, 2, 3] as const;
const WAVE = [0.4, 0.8, 0.55, 1, 0.7, 0.35, 0.9, 0.5, 0.75, 0.45] as const;

function Glasses() {
  return (
    <svg className={styles.glassesArt} viewBox="0 0 320 110" aria-hidden="true">
      <path className={styles.temple} d="M22 30 L4 24" />
      <path className={styles.temple} d="M298 30 L316 24" />
      <path
        className={styles.lens}
        d="M22 32 Q22 22 32 22 H134 Q146 22 145 34 L140 72 Q137 92 117 92 H54 Q35 92 31 74 Z"
      />
      <path
        className={styles.lens}
        d="M298 32 Q298 22 288 22 H186 Q174 22 175 34 L180 72 Q183 92 203 92 H266 Q285 92 289 74 Z"
      />
      <path className={styles.bridge} d="M145 36 Q160 27 175 36" />
      <circle className={styles.camera} cx="36" cy="33" r="4.5" />
      <circle className={styles.led} cx="284" cy="33" r="2.6" />
    </svg>
  );
}

export default function FireSafety() {
  const { t } = useLocale();

  return (
    <div className={styles.wrap}>
      <section className={styles.split} aria-label={t("work.firesafety.title")}>
        <figure className={`${styles.stage} ${styles.stageDark}`}>
          <span className={styles.corners} aria-hidden="true" />
          <span className={styles.rec}>REC</span>
          <Glasses />
          <div className={styles.dictation}>
            <span className={styles.mic} aria-hidden="true" />
            <span className={styles.dictationText}>{t("work.firesafety.mock.note")}</span>
            <span className={styles.wave} aria-hidden="true">
              {WAVE.map((h, i) => (
                <i key={i} style={{ "--h": h, "--i": i } as CSSProperties} />
              ))}
            </span>
          </div>
          <figcaption className={styles.stageLabel}>
            <span>{t("work.firesafety.glasses.label")}</span>
            <strong>{t("work.firesafety.glasses.title")}</strong>
          </figcaption>
        </figure>

        <span className={styles.plus} aria-hidden="true">
          +
        </span>

        <figure className={`${styles.stage} ${styles.stageLight}`}>
          <div className={styles.app}>
            <div className={styles.appBar}>
              <span className={styles.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.appTitle}>{t("work.firesafety.mock.report")}</span>
              <span className={styles.badge}>{t("work.firesafety.mock.draft")}</span>
            </div>
            <div className={styles.appBody}>
              {FINDINGS.map((n) => (
                <div key={n} className={styles.finding} style={{ "--n": n } as CSSProperties}>
                  <span className={styles.thumb} aria-hidden="true" />
                  <div className={styles.findingText}>
                    <strong>
                      {t("work.firesafety.mock.finding")} {n}
                    </strong>
                    <span className={styles.line} />
                    <span className={`${styles.line} ${styles.lineShort}`} />
                    <span className={styles.chip}>
                      {t("work.firesafety.mock.rule")} §
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <figcaption className={styles.stageLabel}>
            <span>{t("work.firesafety.platform.label")}</span>
            <strong>{t("work.firesafety.platform.title")}</strong>
          </figcaption>
        </figure>
      </section>

      <section className={styles.details}>
        <div className={styles.detail}>
          <h2 className={styles.detailTitle}>{t("work.firesafety.glasses.title")}</h2>
          <ul className={styles.points}>
            {Array.from({ length: GLASSES_POINTS }, (_, i) => (
              <li key={i}>{t(`work.firesafety.glasses.point${i + 1}`)}</li>
            ))}
          </ul>
        </div>
        <span className={styles.detailGap} aria-hidden="true" />
        <div className={styles.detail}>
          <h2 className={styles.detailTitle}>{t("work.firesafety.platform.title")}</h2>
          <ul className={styles.points}>
            {Array.from({ length: PLATFORM_POINTS }, (_, i) => (
              <li key={i}>{t(`work.firesafety.platform.point${i + 1}`)}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
