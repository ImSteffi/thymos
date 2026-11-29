"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

import SplatStage, { type Splat } from "@/components/SplatStage";
import { useLocale } from "@/components/LocaleProvider";

import Inquiry from "../inquiry";
import styles from "./index.module.scss";

// Two columns of cards, filled top to bottom (3D work first).
const PROJECTS = [
  "tenzo",
  "platform",
  "district",
  "avatar",
  "drillin",
  "webexpert",
  "lawfirm",
  "earlier",
] as const;
type ProjectId = (typeof PROJECTS)[number];

const LINKS: Partial<Record<ProjectId, string>> = {
  drillin: "https://drillintechnologies.com",
  tenzo: "https://tenzo.ee",
  platform: "https://app.tenzo.ee",
};

const LOGOS: Partial<Record<ProjectId, string>> = {
  webexpert: "/icons/web_expert.png",
  drillin: "/icons/drillin.png",
  avatar: "/icons/drillin.png",
  tenzo: "/icons/tenzo-icon.svg",
  platform: "/icons/tenzo-icon.svg",
};

// Dialogs made of titled parts; `points` is the number of pointN keys in a part.
const PARTS: Partial<Record<ProjectId, { id: string; points: number }[]>> = {
  webexpert: [
    { id: "saas", points: 0 },
    { id: "enterprise", points: 4 },
  ],
  earlier: [
    { id: "limegrow", points: 0 },
    { id: "newwebtec", points: 0 },
  ],
};

const AVATAR_STEPS = ["motion", "skin", "result"] as const;

const BACKUP_CODE_URL = "https://github.com/ImSteffi/ICP_backup";

const TENZO_SPLAT: Splat = {
  id: "283a2ab0",
  src: "/ss/s?id=283a2ab0",
  titleKey: "viewer.splatA",
};

export default function Work() {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeId, setActiveId] = useState<ProjectId | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeId && !dialog.open) dialog.showModal();
  }, [activeId]);

  function open(id: ProjectId) {
    setActiveId(id);
  }

  function close() {
    dialogRef.current?.close();
    setActiveId(null);
  }

  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) close();
  }

  const link = activeId ? LINKS[activeId] : undefined;

  return (
    <section id="inquiry" className={styles.work} aria-label={t("work.ariaLabel")}>
      <div className={styles.bento}>
        {PROJECTS.map((id) => (
          <button
            key={id}
            type="button"
            className={styles.card}
            onClick={() => open(id)}
            aria-haspopup="dialog"
          >
            <span className={styles.kicker}>{t(`work.${id}.kicker`)}</span>
            <span className={styles.cardHead}>
              {LOGOS[id] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={LOGOS[id]} alt="" className={styles.cardLogo} />
              ) : null}
              <span className={styles.cardTitle}>{t(`work.${id}.title`)}</span>
            </span>
            <span className={styles.cardLine}>{t(`work.${id}.line`)}</span>
            <span className={styles.cardAction}>{t("work.open")}</span>
          </button>
        ))}

        <div className={styles.panel}>
          <Inquiry />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={`${styles.dialog} ${activeId === "tenzo" || activeId === "lawfirm" || activeId === "avatar" || activeId === "webexpert" ? styles.dialogWide : ""}`}
        aria-labelledby="work-dialog-title"
        onClose={() => setActiveId(null)}
        onClick={onDialogClick}
        onCancel={(event) => {
          if (document.pointerLockElement) event.preventDefault();
        }}
      >
        {activeId ? (
          <div className={styles.dialogBody}>
            <button type="button" className={styles.close} onClick={close}>
              {t("work.close")}
            </button>
            <p className={styles.dialogKicker}>{t(`work.${activeId}.kicker`)}</p>
            <h2 id="work-dialog-title" className={styles.dialogTitle}>
              {t(`work.${activeId}.title`)}
            </h2>
            {activeId === "lawfirm" ? (
              <>
                <section className={styles.part}>
                  <h3 className={styles.partTitle}>{t("work.lawfirm.websites.title")}</h3>
                  <p className={styles.dialogCopy}>{t("work.lawfirm.websites.body")}</p>
                </section>
                <section className={styles.part}>
                  <h3 className={styles.partTitle}>{t("work.lawfirm.backup.title")}</h3>
                  <p className={styles.dialogCopy}>{t("work.lawfirm.backup.body")}</p>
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
                    <a
                      className={styles.visit}
                      href={BACKUP_CODE_URL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("work.lawfirm.backup.codeLink")}
                    </a>
                  </p>
                </section>
              </>
            ) : PARTS[activeId] ? (
              PARTS[activeId].map((part) => (
                <section key={part.id} className={styles.part}>
                  <h3 className={styles.partTitle}>{t(`work.${activeId}.${part.id}.title`)}</h3>
                  <p className={styles.dialogCopy}>{t(`work.${activeId}.${part.id}.body`)}</p>
                  {part.points > 0 ? (
                    <ul className={styles.points}>
                      {Array.from({ length: part.points }, (_, i) => (
                        <li key={i}>{t(`work.${activeId}.${part.id}.point${i + 1}`)}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))
            ) : activeId === "avatar" ? (
              <>
                <p className={styles.dialogCopy}>{t("work.avatar.intro")}</p>
                {AVATAR_STEPS.map((step) => (
                  <section key={step} className={styles.part}>
                    <h3 className={styles.partTitle}>{t(`work.avatar.${step}.title`)}</h3>
                    <p className={styles.dialogCopy}>{t(`work.avatar.${step}.body`)}</p>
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
              <>
                <p className={styles.dialogCopy}>{t(`work.${activeId}.problem`)}</p>
                <p className={styles.dialogCopy}>{t(`work.${activeId}.solution`)}</p>
                {link ? (
                  <a className={styles.visit} href={link} target="_blank" rel="noreferrer">
                    {t("work.visit")}
                  </a>
                ) : null}
              </>
            )}
            {activeId === "tenzo" ? (
              <div className={styles.scan}>
                <SplatStage splat={TENZO_SPLAT} compact />
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
