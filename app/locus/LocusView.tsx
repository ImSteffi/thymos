"use client";

import { useLocale } from "@/components/LocaleProvider";
import SplatStage from "@/components/SplatStage";

import { ContactForm, LangToggle, SPLATS } from "./_shared/parts";
import styles from "./locus.module.scss";

export default function LocusView() {
  const { t } = useLocale();

  return (
    <>
      <section className={styles.hero} aria-label={t("locus.brand")}>
        <div className={styles.heroBar}>
          <span className={styles.wordmark}>{t("locus.brand")}</span>
          <LangToggle styles={styles} />
        </div>

        <div className={styles.stage}>
          <div className={styles.panels}>
            {SPLATS.map((splat, index) => (
              <SplatStage key={splat.id} splat={splat} eager={index === 0} />
            ))}
          </div>

          <div className={styles.scrim} aria-hidden="true" />
          <h1 className={styles.title}>{t("locus.heroHeadline")}</h1>
        </div>

        <div className={styles.actions}>
          <p className={styles.sub}>{t("locus.heroSub")}</p>
          <a className={styles.cta} href="#contact">
            {t("locus.cta")}
          </a>
        </div>
      </section>

      <section className={styles.pull}>
        <div className={styles.pullCard}>
          <p className={styles.pullQuote}>{t("locus.pullQuote")}</p>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactPanel}>
          <h2 className={styles.contactTitle}>{t("locus.contactTitle")}</h2>
          <p className={styles.contactBody}>{t("locus.contactBody")}</p>
          <ContactForm styles={styles} />
        </div>
        <p className={styles.footnote}>{t("locus.footerNote")}</p>
      </section>
    </>
  );
}
