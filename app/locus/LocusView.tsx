"use client";

import {
  useCallback,
  useEffect,
  useState,
  type MouseEvent,
} from "react";

import { useLocale } from "@/components/LocaleProvider";
import SplatStage from "@/components/SplatStage";

import { ContactForm, LangToggle, SPLATS } from "./_shared/parts";
import styles from "./locus.module.scss";

const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

function focusFirstEmptyInput(root: HTMLElement) {
  const fields = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "input:not([type='hidden']):not([disabled]), textarea:not([disabled])",
  );
  const empty = Array.from(fields).find((field) => !field.value.trim());
  (empty ?? fields[0])?.focus({ preventScroll: true });
}

export default function LocusView() {
  const { t } = useLocale();
  const [isTouch, setIsTouch] = useState(false);
  const [readyIds, setReadyIds] = useState<Set<string>>(() => new Set());
  const splatsLoading = !SPLATS.every((splat) => readyIds.has(splat.id));

  const onSplatReadyChange = useCallback((id: string, ready: boolean) => {
    setReadyIds((prev) => {
      const has = prev.has(id);
      if (ready === has) return prev;
      const next = new Set(prev);
      if (ready) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const query = window.matchMedia(TOUCH_QUERY);
    const sync = () => setIsTouch(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  function onCtaClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const contact = document.getElementById("contact");
    if (!contact) return;

    let done = false;
    const afterScroll = () => {
      if (done) return;
      done = true;
      focusFirstEmptyInput(contact);
    };

    const fallback = window.setTimeout(afterScroll, 700);
    const onEnd = () => {
      window.clearTimeout(fallback);
      afterScroll();
    };
    window.addEventListener("scrollend", onEnd, { once: true });

    contact.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section className={styles.hero} aria-label={t("locus.brand")}>
        <div className={styles.heroBar}>
          <span className={styles.wordmark}>{t("locus.brand")}</span>
          <LangToggle styles={styles} />
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleHighlight}>
            {t("locus.heroHeadlineHighlight")}
          </span>
          {t("locus.heroHeadlineAfter")}
        </h1>

        <div className={styles.stage}>
          <div className={styles.panels}>
            {SPLATS.map((splat, index) => (
              <SplatStage
                key={splat.id}
                splat={splat}
                eager={index === 0}
                releaseAlign={index === 0 ? "left" : "right"}
                onReadyChange={(ready) => onSplatReadyChange(splat.id, ready)}
              />
            ))}
          </div>

          {splatsLoading ? (
            <p className={styles.loading} role="status" aria-live="polite">
              {t("locus.loadingWait")}
            </p>
          ) : null}

          <div className={styles.scrim} aria-hidden="true" />

          <div className={styles.instructions} role="note">
            <p className={styles.instructionsLead}>
              {t("locus.instructionsStart")}
            </p>
            <div className={styles.instructionsPill}>
              <div className={styles.instructionsInner}>
                {isTouch ? (
                  <div className={styles.instructionsTouch}>
                    <span className={styles.instructionsCopy}>
                      {t("locus.instructionsUse")}
                    </span>
                    <span className={styles.joyIcon} aria-hidden="true" />
                    <span className={styles.joyIcon} aria-hidden="true" />
                    <span className={styles.instructionsCopy}>
                      {t("locus.instructionsInteract")}
                    </span>
                  </div>
                ) : (
                  <div className={styles.instructionsDesktop}>
                    <span className={styles.instructionsCopy}>
                      {t("locus.instructionsMove")}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className={styles.keyIcon}
                      src="/locus/WASD.png"
                      alt="WASD"
                      width={96}
                      height={64}
                    />
                    <span className={styles.instructionsCopy}>
                      {t("locus.instructionsOr")}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className={styles.keyIcon}
                      src="/locus/arrows.png"
                      alt={t("locus.instructionsArrows")}
                      width={96}
                      height={64}
                    />
                    <span className={styles.instructionsSep} aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className={styles.mouseIcon}
                      src="/locus/mouse.svg"
                      alt=""
                      width={24}
                      height={24}
                    />
                    <span className={styles.instructionsCopy}>
                      {t("locus.instructionsLook")}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <p className={styles.sub}>{t("locus.heroSub")}</p>
          <a className={styles.cta} href="#contact" onClick={onCtaClick}>
            {t("locus.cta")}
          </a>
        </div>
      </section>

      <section className={styles.pull}>
        <p className={styles.pullQuote}>
          {t("locus.pullQuoteBefore")}
          <em className={styles.pullEmphasis}>{t("locus.pullQuoteEmphasis")}</em>
          {t("locus.pullQuoteAfter")}
        </p>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactPanel}>
          <h2 className={styles.contactTitle}>{t("locus.contactTitle")}</h2>
          <ContactForm styles={styles} />
        </div>
      </section>
    </>
  );
}
