"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";
import { WORK_IDS, WORK_LINKS, WORK_LOGOS, WORK_PARTS, type WorkId } from "@/lib/work";

import FireSafety from "./FireSafety";
import styles from "./page.module.scss";

const AVATAR_STEPS = ["motion", "skin", "result"] as const;

const BACKUP_CODE_URL = "https://github.com/ImSteffi/ICP_backup";

const TENZO_TOUR_URL =
  "https://app.tenzo.ee/tour-viewer/tour.html?tour=2017be6d-4d3f-49a3-afeb-c3199821fe6d&floor=3";

export default function WorkView({ id }: { id: WorkId }) {
  const { locale, setLocale, t } = useLocale();
  const next = WORK_IDS[(WORK_IDS.indexOf(id) + 1) % WORK_IDS.length];
  const link = WORK_LINKS[id];
  const logo = WORK_LOGOS[id];
  const wide = id === "firesafety";

  return (
    <div className={styles.page}>
      <header className={styles.mast}>
        <Link href="/#inquiry" className={styles.back}>
          ← {t("work.back")}
        </Link>
        <div className={styles.lang} role="group" aria-label={t("nav.langLabel")}>
          {(["en", "et"] as const).map((code) => (
            <button
              key={code}
              type="button"
              className={`${styles.langBtn} ${locale === code ? styles.langActive : ""}`}
              onClick={() => setLocale(code)}
              aria-pressed={locale === code}
              aria-label={t(code === "en" ? "nav.langEn" : "nav.langEt")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={code === "en" ? "/icons/united_kingdom_flag.png" : "/icons/estonia_flag.png"}
                alt=""
                width={22}
                height={16}
                className={styles.langFlag}
              />
            </button>
          ))}
        </div>
      </header>

      <main className={`${styles.main} ${wide ? styles.mainWide : ""}`}>
        <header className={styles.intro}>
          <span className={styles.kicker}>{t(`work.${id}.kicker`)}</span>
          <div className={styles.titleRow}>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className={styles.logo} />
            ) : null}
            <h1 className={styles.title}>{t(`work.${id}.title`)}</h1>
          </div>
          <p className={styles.lead}>{t(`work.${id}.${wide ? "problem" : "line"}`)}</p>
        </header>

        {id === "firesafety" ? (
          <FireSafety />
        ) : (
          <article className={styles.body}>
            {id === "lawfirm" ? (
              <>
                <section className={styles.part}>
                  <h2 className={styles.partTitle}>{t("work.lawfirm.websites.title")}</h2>
                  <p className={styles.copy}>{t("work.lawfirm.websites.body")}</p>
                </section>
                <section className={styles.part}>
                  <h2 className={styles.partTitle}>{t("work.lawfirm.backup.title")}</h2>
                  <p className={styles.copy}>{t("work.lawfirm.backup.body")}</p>
                  <figure className={styles.figure}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/work/backup-app-illustration.svg"
                      alt={t("work.lawfirm.backup.imageAlt")}
                      className={styles.figureImg}
                    />
                    <figcaption className={styles.figureCaption}>
                      {t("work.lawfirm.backup.imageCaption")}
                    </figcaption>
                  </figure>
                  <p className={styles.note}>
                    {t("work.lawfirm.backup.codeNote")}{" "}
                    <a className={styles.visit} href={BACKUP_CODE_URL} target="_blank" rel="noreferrer">
                      {t("work.lawfirm.backup.codeLink")}
                    </a>
                  </p>
                </section>
              </>
            ) : WORK_PARTS[id] ? (
              WORK_PARTS[id].map((part) => (
                <section key={part.id} className={styles.part}>
                  <h2 className={styles.partTitle}>{t(`work.${id}.${part.id}.title`)}</h2>
                  <p className={styles.copy}>{t(`work.${id}.${part.id}.body`)}</p>
                  {part.points > 0 ? (
                    <ul className={styles.points}>
                      {Array.from({ length: part.points }, (_, i) => (
                        <li key={i}>{t(`work.${id}.${part.id}.point${i + 1}`)}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))
            ) : id === "avatar" ? (
              <>
                <p className={styles.copy}>{t("work.avatar.intro")}</p>
                {AVATAR_STEPS.map((step) => (
                  <section key={step} className={styles.part}>
                    <h2 className={styles.partTitle}>{t(`work.avatar.${step}.title`)}</h2>
                    <p className={styles.copy}>{t(`work.avatar.${step}.body`)}</p>
                    {step === "motion" ? null : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className={styles.figureImg}
                        src={step === "skin" ? "/work/avatar/skin-inputs.jpg" : "/work/avatar/skin-dancing.jpg"}
                        alt={t(`work.avatar.${step}.mediaAlt`)}
                      />
                    )}
                  </section>
                ))}
                <p className={styles.note}>{t("work.avatar.note")}</p>
              </>
            ) : (
              <section className={styles.part}>
                <p className={styles.copy}>{t(`work.${id}.problem`)}</p>
                <p className={styles.copy}>{t(`work.${id}.solution`)}</p>
              </section>
            )}

            {id === "tenzo" ? (
              <iframe
                className={styles.tour}
                src={TENZO_TOUR_URL}
                title={t("work.tenzo.title")}
                allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
                allowFullScreen
              />
            ) : null}

            {link ? (
              <a className={styles.visit} href={link} target="_blank" rel="noreferrer">
                {t("work.visit")} ↗
              </a>
            ) : null}
          </article>
        )}

        <footer className={styles.foot}>
          <div className={styles.cta}>
            <h2 className={styles.ctaTitle}>{t("work.ctaTitle")}</h2>
            <Link href="/#inquiry" className={styles.ctaButton}>
              {t("work.ctaButton")} →
            </Link>
          </div>
          <Link href={`/work/${next}`} className={styles.next}>
            <span className={styles.kicker}>{t("work.next")}</span>
            <span className={styles.nextTitle}>{t(`work.${next}.title`)} →</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
