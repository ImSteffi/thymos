"use client";

import { useState, type MouseEvent } from "react";

import { useLocale } from "@/components/LocaleProvider";

import styles from "./index.module.scss";

const PARTNER_IDS = [
  "web_expert",
  "drillin",
  "ryde_clothing",
  "new_web_tec",
  "limegrow",
] as const;

const PARTNER_FILES: Record<(typeof PARTNER_IDS)[number], string> = {
  web_expert: "/icons/web_expert.png",
  drillin: "/icons/drillin.png",
  ryde_clothing: "/icons/ryde_clothing.jpg",
  new_web_tec: "/icons/new_web_tec.png",
  limegrow: "/icons/limegrow.png",
};

// Headline lines, all shown at once (copy in hero.titles.<n>).
const TITLES = [1, 2, 3, 4] as const;

const STEPS = [
  { id: "step1", stat: "call" },
  { id: "step2", stat: null },
  { id: "step3", stat: "speed" },
] as const;

const SERVICES = [
  { id: "threeD", href: "#services", tags: ["LiDAR", "Gaussian Splatting", "CUDA"] },
  { id: "automation", href: "#examples", tags: ["LLMs", "Document AI", "Integrations"] },
  { id: "software", href: "#inquiry", tags: ["Next.js", "React", "TypeScript"] },
] as const;

export default function Hero() {
  const { locale, setLocale, t } = useLocale();
  const [openPartner, setOpenPartner] = useState<string | null>(null);

  function scrollTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function togglePartner(id: string) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOpenPartner((current) => (current === id ? null : id));
  }

  return (
    <section id="hero" className={styles.hero} aria-label={t("hero.ariaLabel")}>
      <header className={styles.mast}>
        <a
          className={styles.mastLink}
          href="https://www.linkedin.com/in/steven-kristjan-rekand"
          target="_blank"
          rel="noreferrer"
        >
          {t("nav.linkedin")}
        </a>
        <div className={styles.mastCenter}>
          <strong className={styles.brand}>{t("brand.name")}</strong>
        </div>

        <div className={styles.lang} role="group" aria-label={t("nav.langLabel")}>
          <button
            type="button"
            className={`${styles.langBtn} ${locale === "en" ? styles.langActive : ""}`}
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
            aria-label={t("nav.langEn")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/united_kingdom_flag.png"
              alt=""
              width={22}
              height={16}
              className={styles.langFlag}
            />
          </button>
          <button
            type="button"
            className={`${styles.langBtn} ${locale === "et" ? styles.langActive : ""}`}
            onClick={() => setLocale("et")}
            aria-pressed={locale === "et"}
            aria-label={t("nav.langEt")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/estonia_flag.png"
              alt=""
              width={22}
              height={16}
              className={styles.langFlag}
            />
          </button>
        </div>
      </header>

      <div className={styles.bento}>
        <div className={`${styles.cell} ${styles.lead}`}>
          <div className={styles.partners}>
            <span className={styles.partnersLabel}>{t("hero.partnersLabel")}</span>
            <ul className={styles.partnerLogos} aria-label={t("hero.partnersAria")}>
              {PARTNER_IDS.map((id) => {
                const name = t(`partners.${id}`);
                const isOpen = openPartner === id;
                return (
                  <li
                    key={id}
                    className={`${styles.partner} ${isOpen ? styles.partnerOpen : ""}`}
                  >
                    <button
                      type="button"
                      className={styles.partnerHit}
                      aria-expanded={isOpen}
                      aria-label={name}
                      onClick={() => togglePartner(id)}
                    >
                      <img
                        src={PARTNER_FILES[id]}
                        alt=""
                        width={72}
                        height={28}
                        className={styles.partnerImg}
                      />
                    </button>
                    <div className={styles.partnerHud} aria-hidden={!isOpen}>
                      <span className={styles.partnerStem} />
                      <span className={styles.partnerFork}>
                        <span className={styles.partnerBar} />
                      </span>
                      <span className={styles.partnerName}>{name}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.headline}>
            <h1 className={styles.title}>
              {TITLES.map((n) => (
                <span key={n} className={styles.titleLine}>
                  {t(`hero.titles.${n}.before`)}
                  <span className={styles.emphasis}>{t(`hero.titles.${n}.highlight`)}</span>
                  {t(`hero.titles.${n}.after`)}
                </span>
              ))}
            </h1>
            <p className={styles.sub}>{t("hero.sub")}</p>
          </div>
          <a className={styles.cta} href="#inquiry" onClick={(event) => scrollTo(event, "inquiry")}>
            <span className={styles.ctaLabel}>{t("hero.cta")}</span>
          </a>
        </div>

        <div className={`${styles.cell} ${styles.about}`}>
          <h2 className={styles.aboutTitle}>{t("hero.aboutTitle")}</h2>
          <ol className={styles.steps}>
            {STEPS.map(({ id, stat }) => (
              <li key={id} className={styles.step}>
                <h3 className={styles.stepTitle}>{t(`hero.steps.${id}.title`)}</h3>
                <p className={styles.stepBody}>{t(`hero.steps.${id}.body`)}</p>
                {stat ? (
                  <div className={`${styles.chip} ${stat === "call" ? styles.chipAccent : ""}`}>
                    <span className={styles.chipKicker}>{t(`hero.${stat}.kicker`)}</span>
                    <span className={styles.chipBig}>{t(`hero.${stat}.big`)}</span>
                    <span className={styles.chipLabel}>{t(`hero.${stat}.label`)}</span>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
          <p className={styles.aboutBody}>{t("hero.aboutBody")}</p>
        </div>

        <div className={`${styles.cell} ${styles.services}`}>
          <h2 className={styles.aboutTitle}>{t("hero.services.title")}</h2>
          <ul className={styles.serviceList}>
            {SERVICES.map(({ id, href, tags }) => (
              <li key={id}>
                <a
                  className={styles.service}
                  href={href}
                  onClick={href.startsWith("#") ? (event) => scrollTo(event, href.slice(1)) : undefined}
                >
                  <span className={styles.serviceTitle}>{t(`hero.services.${id}.title`)}</span>
                  <span className={styles.serviceBody}>{t(`hero.services.${id}.body`)}</span>
                  <span className={styles.serviceTags}>
                    {tags.map((tag) => (
                      <span key={tag} className={styles.serviceTag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                  <span className={styles.serviceLink}>{t(`hero.services.${id}.link`)} →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
