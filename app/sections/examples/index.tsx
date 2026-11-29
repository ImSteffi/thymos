"use client";

import type { MouseEvent } from "react";

import { useLocale } from "@/components/LocaleProvider";

import styles from "./index.module.scss";

const EXAMPLES = ["documents", "inbox", "knowledge", "systems"] as const;

export default function Examples() {
  const { t } = useLocale();

  function scrollToInquiry(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("inquiry");
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <section id="examples" className={styles.examples} aria-label={t("examples.ariaLabel")}>
      <div className={styles.bento}>
        <div className={`${styles.cell} ${styles.lead}`}>
          <span className={styles.kicker}>{t("examples.kicker")}</span>
          <div className={styles.leadText}>
            <h2 className={styles.title}>
              {t("examples.titleBefore")}{" "}
              <span className={styles.emphasis}>{t("examples.titleHighlight")}</span>
            </h2>
            <p className={styles.sub}>{t("examples.sub")}</p>
          </div>
          <a className={styles.link} href="#inquiry" onClick={scrollToInquiry}>
            {t("examples.cta")}
          </a>
        </div>

        {EXAMPLES.map((id) => (
          <article key={id} className={`${styles.cell} ${styles.card}`}>
            <span className={styles.kicker}>
              {t(`examples.${id}.kicker`)}
            </span>
            <div className={styles.swap}>
              <p className={styles.before}>
                <s>{t(`examples.${id}.before`)}</s>
              </p>
              <h3 className={styles.after}>{t(`examples.${id}.after`)}</h3>
            </div>
            <p className={styles.how}>{t(`examples.${id}.how`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
