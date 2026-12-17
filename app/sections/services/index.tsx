"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import { useLocale } from "@/components/LocaleProvider";

import styles from "./index.module.scss";

const SERVICES = [
  { id: "capture", href: "/3d", tags: ["LiDAR", "Gaussian Splatting", "Digital twins"] },
  { id: "humans", href: "#inquiry", tags: ["SMPL-X", "Gaussian avatars", "USDZ", "WebGL"] },
  { id: "gpu", href: "/3d#process", tags: ["CUDA", "PyTorch", "gsplat", "NVIDIA Blackwell"] },
  { id: "automation", href: "#examples", tags: ["LLMs", "Document AI", "Integrations"] },
  { id: "software", href: "#inquiry", tags: ["Next.js", "React", "TypeScript", "APIs"] },
] as const;

const POINTS = ["point1", "point2", "point3"] as const;

// Sections of the "what I've built" dialog behind the GPU card, and how many points each has.
const GPU_SECTIONS = [
  { id: "enhancer", points: 5 },
  { id: "humans", points: 3 },
  { id: "method", points: 3 },
] as const;

export default function Services() {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [gpuOpen, setGpuOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (gpuOpen && dialog && !dialog.open) dialog.showModal();
  }, [gpuOpen]);

  function closeGpu() {
    dialogRef.current?.close();
    setGpuOpen(false);
  }

  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) closeGpu();
  }

  function scrollTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.bento}>
        <div className={`${styles.cell} ${styles.lead}`}>
          <span className={styles.kicker}>{t("services.kicker")}</span>
          <div className={styles.leadText}>
            <h2 id="services-title" className={styles.title}>
              {t("services.titleBefore")}{" "}
              <span className={styles.emphasis}>{t("services.titleHighlight")}</span>
            </h2>
            <p className={styles.sub}>{t("services.sub")}</p>
          </div>
          <div className={styles.building}>
            <span className={styles.buildingKicker}>
              <span className={styles.pulse} aria-hidden="true" />
              {t("services.building.kicker")}
            </span>
            <p className={styles.buildingTitle}>{t("services.building.title")}</p>
            <p className={styles.buildingBody}>{t("services.building.body")}</p>
          </div>
          <a className={styles.cta} href="#inquiry" onClick={(event) => scrollTo(event, "inquiry")}>
            {t("services.cta")}
          </a>
        </div>

        {SERVICES.map(({ id, href, tags }) => (
          <article
            key={id}
            className={`${styles.cell} ${styles.card} ${id === "gpu" ? styles.cardClickable : ""}`}
            // The whole GPU card opens its dialog; the button below keeps it keyboard-reachable.
            onClick={id === "gpu" ? () => setGpuOpen(true) : undefined}
          >
            <div className={styles.cardTop}>
              <span className={styles.kicker}>
                {t(`services.${id}.kicker`)}
              </span>
              <h3 className={styles.cardTitle}>{t(`services.${id}.title`)}</h3>
              <ul className={styles.points}>
                {POINTS.map((point) => (
                  <li key={point}>{t(`services.${id}.${point}`)}</li>
                ))}
              </ul>
            </div>
            <div className={styles.cardBottom}>
              <ul className={styles.tags} aria-label={t("services.tagsLabel")}>
                {tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
              {id === "gpu" ? (
                <button
                  type="button"
                  className={styles.proof}
                  onClick={() => setGpuOpen(true)}
                  aria-haspopup="dialog"
                >
                  {t("services.gpu.proof")} →
                </button>
              ) : href.startsWith("#") ? (
                <a
                  className={styles.proof}
                  href={href}
                  onClick={(event) => scrollTo(event, href.slice(1))}
                >
                  {t(`services.${id}.proof`)} →
                </a>
              ) : (
                <Link className={styles.proof} href={href}>
                  {t(`services.${id}.proof`)} →
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="gpu-dialog-title"
        onClose={() => setGpuOpen(false)}
        onClick={onDialogClick}
      >
        {gpuOpen ? (
          <div className={styles.dialogBody}>
            <button type="button" className={styles.close} onClick={closeGpu}>
              {t("services.gpu.dialog.close")}
            </button>
            <p className={styles.kicker}>{t("services.gpu.kicker")}</p>
            <h2 id="gpu-dialog-title" className={styles.dialogTitle}>
              {t("services.gpu.title")}
            </h2>
            <p className={styles.dialogCopy}>{t("services.gpu.dialog.intro")}</p>
            {GPU_SECTIONS.map(({ id, points }) => (
              <section key={id} className={styles.part}>
                <h3 className={styles.partTitle}>
                  {t(`services.gpu.dialog.${id}.title`)}
                </h3>
                {id === "method" ? null : (
                  <p className={styles.dialogCopy}>{t(`services.gpu.dialog.${id}.body`)}</p>
                )}
                <ul className={styles.dialogPoints}>
                  {Array.from({ length: points }, (_, i) => (
                    <li key={i}>{t(`services.gpu.dialog.${id}.point${i + 1}`)}</li>
                  ))}
                </ul>
              </section>
            ))}
            <p className={styles.note}>{t("services.gpu.dialog.note")}</p>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
