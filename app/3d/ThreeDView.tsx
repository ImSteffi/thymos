"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";

import Inquiry from "../sections/inquiry";
import styles from "./page.module.scss";

const OUTPUTS = ["points", "splats"] as const;
const METHODS = ["portalcam", "drone", "photos", "drawings"] as const;
const USES = ["before", "progress", "heritage", "sales"] as const;
const POINTS = ["point1", "point2", "point3"] as const;
const PROCESS = ["clean", "convert", "compute"] as const;
const STEPS = ["step1", "step2", "step3"] as const;

// Apartment tour made from 56 photos (4 of them shown as the input).
const EXAMPLE_PHOTOS = [0, 9, 22, 34] as const;
const EXAMPLE_TOUR_URL = "https://www.tenzo.ee/fred";

const HERO_TOUR_URL =
  "https://app.tenzo.ee/tour-viewer/tour.html?tour=2017be6d-4d3f-49a3-afeb-c3199821fe6d&floor=3";

export default function ThreeDView() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className={styles.page}>
      <header className={styles.mast}>
        <Link href="/" className={styles.back}>
          ← {t("brand.name")}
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

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="three-d-title">
          <div className={`${styles.cell} ${styles.lead}`}>
            <span className={styles.kicker}>{t("threeD.hero.kicker")}</span>
            <div className={styles.leadText}>
              <h1 id="three-d-title" className={styles.title}>
                {t("threeD.hero.titleBefore")}{" "}
                <span className={styles.emphasis}>{t("threeD.hero.titleHighlight")}</span>
              </h1>
              <p className={styles.sub}>{t("threeD.hero.sub")}</p>
            </div>
            <a className={styles.cta} href="#contact">
              {t("threeD.hero.cta")}
            </a>
          </div>

          <div className={styles.demo}>
            <iframe
              className={styles.tour}
              src={HERO_TOUR_URL}
              title={t("threeD.hero.titleHighlight")}
              allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
              allowFullScreen
            />
          </div>
        </section>

        <section className={styles.block} aria-labelledby="three-d-outputs">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.outputs.kicker")}</span>
            <h2 id="three-d-outputs" className={styles.blockTitle}>
              {t("threeD.outputs.title")}
            </h2>
            <p className={styles.blockSub}>{t("threeD.outputs.sub")}</p>
          </div>
          <div className={styles.grid2}>
            {OUTPUTS.map((id) => (
              <article key={id} className={`${styles.cell} ${styles.deliver}`}>
                <h3 className={styles.cardTitle}>{t(`threeD.outputs.${id}.title`)}</h3>
                <p className={styles.cardLine}>{t(`threeD.outputs.${id}.body`)}</p>
                <ul className={styles.points}>
                  {POINTS.map((point) => (
                    <li key={point}>{t(`threeD.outputs.${id}.${point}`)}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={styles.note}>{t("threeD.outputs.note")}</p>
        </section>

        <section className={styles.block} aria-labelledby="three-d-methods">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.methods.kicker")}</span>
            <h2 id="three-d-methods" className={styles.blockTitle}>
              {t("threeD.methods.title")}
            </h2>
            <p className={styles.blockSub}>{t("threeD.methods.sub")}</p>
          </div>
          <div className={styles.grid2}>
            {METHODS.map((id) => (
              <article key={id} className={`${styles.cell} ${styles.method}`}>
                <span className={styles.methodTag}>{t(`threeD.methods.${id}.tag`)}</span>
                <h3 className={styles.cardTitle}>{t(`threeD.methods.${id}.title`)}</h3>
                <p className={styles.cardLine}>{t(`threeD.methods.${id}.body`)}</p>
                <ul className={styles.points}>
                  {POINTS.map((point) => (
                    <li key={point}>{t(`threeD.methods.${id}.${point}`)}</li>
                  ))}
                </ul>
                <p className={styles.cardUse}>
                  <strong>{t("threeD.methods.youGet")}:</strong> {t(`threeD.methods.${id}.get`)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.block} aria-labelledby="three-d-example">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.example.kicker")}</span>
            <h2 id="three-d-example" className={styles.blockTitle}>
              {t("threeD.example.title")}
            </h2>
            <p className={styles.blockSub}>{t("threeD.example.sub")}</p>
          </div>
          <div className={styles.example}>
            <figure className={`${styles.cell} ${styles.exampleIn}`}>
              <span className={styles.kicker}>{t("threeD.example.inputKicker")}</span>
              <div className={styles.photos}>
                {EXAMPLE_PHOTOS.map((n) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={n}
                    src={`/work/fred/photo-${n}.webp`}
                    alt={t("threeD.example.photoAlt")}
                    width={960}
                    height={720}
                    loading="lazy"
                  />
                ))}
              </div>
              <figcaption className={styles.demoNote}>{t("threeD.example.inputCaption")}</figcaption>
            </figure>

            <div className={styles.arrow} aria-hidden="true">
              →
            </div>

            <div className={`${styles.cell} ${styles.exampleOut}`}>
              <span className={styles.kicker}>{t("threeD.example.outputKicker")}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.floorplan}
                src="/work/fred/floorplan.svg"
                alt={t("threeD.example.floorplanAlt")}
                width={1500}
                height={930}
                loading="lazy"
              />
              <ul className={styles.points}>
                {POINTS.map((point) => (
                  <li key={point}>{t(`threeD.example.${point}`)}</li>
                ))}
              </ul>
              <a className={styles.tourLink} href={EXAMPLE_TOUR_URL} target="_blank" rel="noopener noreferrer">
                {t("threeD.example.cta")}
              </a>
            </div>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="three-d-uses">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.uses.kicker")}</span>
            <h2 id="three-d-uses" className={styles.blockTitle}>
              {t("threeD.uses.title")}
            </h2>
          </div>
          <div className={styles.grid4}>
            {USES.map((id) => (
              <article key={id} className={`${styles.cell} ${styles.card}`}>
                <h3 className={styles.cardTitle}>{t(`threeD.uses.${id}.title`)}</h3>
                <p className={styles.cardLine}>{t(`threeD.uses.${id}.body`)}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className={styles.block} aria-labelledby="three-d-process">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.process.kicker")}</span>
            <h2 id="three-d-process" className={styles.blockTitle}>
              {t("threeD.process.title")}
            </h2>
            <p className={styles.blockSub}>{t("threeD.process.sub")}</p>
          </div>
          <div className={styles.grid3}>
            {PROCESS.map((id) => (
              <article key={id} className={`${styles.cell} ${styles.deliver}`}>
                <h3 className={styles.cardTitle}>{t(`threeD.process.${id}.title`)}</h3>
                <p className={styles.cardLine}>{t(`threeD.process.${id}.body`)}</p>
                <ul className={styles.points}>
                  {POINTS.map((point) => (
                    <li key={point}>{t(`threeD.process.${id}.${point}`)}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.block} aria-labelledby="three-d-steps">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{t("threeD.steps.kicker")}</span>
            <h2 id="three-d-steps" className={styles.blockTitle}>
              {t("threeD.steps.title")}
            </h2>
          </div>
          <ol className={styles.grid3}>
            {STEPS.map((id) => (
              <li key={id} className={`${styles.cell} ${styles.step}`}>
                <h3 className={styles.cardTitle}>{t(`threeD.steps.${id}.title`)}</h3>
                <p className={styles.cardLine}>{t(`threeD.steps.${id}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={styles.contact} aria-label={t("threeD.contactAria")}>
          <div className={styles.panel}>
            <Inquiry defaultProject="scan" titleKey="threeD.contactTitle" />
          </div>
        </section>
      </main>
    </div>
  );
}
