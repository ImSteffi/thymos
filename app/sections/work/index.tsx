"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";
import { WORK_IDS, WORK_LOGOS } from "@/lib/work";

import Inquiry from "../inquiry";
import styles from "./index.module.scss";

export default function Work() {
  const { t } = useLocale();

  return (
    <section id="inquiry" className={styles.work} aria-label={t("work.ariaLabel")}>
      <div className={styles.bento}>
        {WORK_IDS.map((id) => (
          <Link
            key={id}
            href={`/work/${id}`}
            className={`${styles.card} ${id === "earlier" ? styles.cardWide : ""}`}
          >
            <span className={styles.kicker}>{t(`work.${id}.kicker`)}</span>
            <span className={styles.cardHead}>
              {WORK_LOGOS[id] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={WORK_LOGOS[id]} alt="" className={styles.cardLogo} />
              ) : null}
              <span className={styles.cardTitle}>{t(`work.${id}.title`)}</span>
            </span>
            <span className={styles.cardLine}>{t(`work.${id}.line`)}</span>
            <span className={styles.cardAction}>{t("work.open")}</span>
          </Link>
        ))}

        <div className={styles.panel}>
          <Inquiry />
        </div>
      </div>
    </section>
  );
}
