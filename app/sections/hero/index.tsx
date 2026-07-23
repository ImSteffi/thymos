"use client";

import Link from "next/link";
import { useState } from "react";

import { useLocale } from "@/components/LocaleProvider";
import { BUILD_SLUGS } from "@/lib/builds";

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

export default function Hero() {
  const { locale, setLocale, t } = useLocale();
  const [copied, setCopied] = useState(false);
  const [openPartner, setOpenPartner] = useState<string | null>(null);

  const email = t("brand.email");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can fail without permission; keep silent UX.
    }
  }

  function togglePartner(id: string) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOpenPartner((current) => (current === id ? null : id));
  }

  return (
    <section id="hero" className={styles.hero} aria-label={t("hero.ariaLabel")}>
      <header className={styles.mast}>
        <div className={styles.mastCenter}>
          <strong className={styles.brand}>{t("brand.name")}</strong>
          <button
            type="button"
            className={styles.mailto}
            onClick={copyEmail}
            aria-label={
              copied
                ? t("nav.emailCopiedAria")
                : t("nav.copyEmail", { email })
            }
          >
            {copied ? t("nav.emailCopied") : email}
          </button>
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
          <h1 className={styles.title}>
            {t("hero.titleBefore")}{" "}
            <span className={styles.emphasis}>{t("hero.titleHighlight")}</span>{" "}
            {t("hero.titleAfter")}
          </h1>
          <a className={styles.cta} href="#inquiry">
            <span className={styles.ctaLabel}>{t("hero.cta")}</span>
          </a>
        </div>

        <div className={`${styles.cell} ${styles.value}`}>
          <div className={styles.big}>{t("hero.fastTitle")}</div>
          <p className={styles.lbl}>{t("hero.fastLine1")}</p>
          <p className={styles.lbl}>{t("hero.fastLine2")}</p>
        </div>

        <div className={`${styles.cell} ${styles.accent}`}>
          <div className={styles.big}>{t("hero.freeTitle")}</div>
          <p className={styles.lbl}>{t("hero.freeBody")}</p>
        </div>

        <div className={`${styles.cell} ${styles.stack}`}>
          <h2 className={styles.stackTitle}>{t("hero.buildsTitle")}</h2>
          <ul className={styles.projects}>
            {BUILD_SLUGS.map((slug) => (
              <li key={slug} className={styles.project}>
                <Link href={`/${slug}`} className={styles.projectLink}>
                  <span className={styles.projectTitle}>{t(`builds.${slug}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
