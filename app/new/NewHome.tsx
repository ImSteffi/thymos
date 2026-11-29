"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

import SplatStage, { type Splat } from "@/components/SplatStage";
import { useLocale } from "@/components/LocaleProvider";

import Inquiry from "../sections/inquiry";
import styles from "./page.module.scss";

// ── Content map ───────────────────────────────────────────────────────────

const TITLES = [1, 2, 3, 4] as const;
const STATS = ["s1", "s2", "s3", "s4"] as const;
const NOW = ["webexpert", "drillin", "thymos", "local3dgs"] as const;
const STEPS = ["step1", "step2", "step3"] as const;

type WorkId =
  | "tenzo"
  | "avatar"
  | "platform"
  | "district"
  | "drillin"
  | "webexpert"
  | "lawfirm"
  | "earlier";
type DetailId = WorkId | "gpu";

type WorkCard = {
  id: WorkId;
  size: "wide" | "narrow" | "third";
  image?: string;
  imageFit?: "cover" | "contain";
  logo?: string; // small mark next to the kicker on image cards
  logos?: string[]; // big logo panel for cards without an image
  stat?: { big: string; label: string };
};

// Bento of clickable cards: 3D work first, then the rest.
const WORK: WorkCard[] = [
  { id: "tenzo", size: "wide", image: "/work/fred/photo-9.webp", logo: "/icons/tenzo-icon.svg" },
  { id: "avatar", size: "narrow", image: "/work/avatar/skin-dancing.jpg", logo: "/icons/drillin.png" },
  { id: "platform", size: "third", image: "/work/fred/floorplan.svg", imageFit: "contain", logo: "/icons/tenzo-icon.svg" },
  { id: "district", size: "third", stat: { big: "home2.stats.s3.big", label: "home2.stats.s3.label" } },
  { id: "drillin", size: "third", logos: ["/icons/drillin.png"] },
  { id: "webexpert", size: "third", logos: ["/icons/web_expert.png"] },
  { id: "lawfirm", size: "third", image: "/work/backup-app-illustration.svg", imageFit: "contain" },
  { id: "earlier", size: "third", logos: ["/icons/limegrow.png", "/icons/new_web_tec.png"] },
];

// Each service opens the work that proves it.
const SERVICES: { id: string; proof: DetailId }[] = [
  { id: "capture", proof: "tenzo" },
  { id: "humans", proof: "avatar" },
  { id: "gpu", proof: "gpu" },
  { id: "automation", proof: "drillin" },
  { id: "software", proof: "webexpert" },
];

const PARTNERS = [
  { id: "web_expert", src: "/icons/web_expert.png" },
  { id: "drillin", src: "/icons/drillin.png" },
  { id: "ryde_clothing", src: "/icons/ryde_clothing.jpg" },
  { id: "new_web_tec", src: "/icons/new_web_tec.png" },
  { id: "limegrow", src: "/icons/limegrow.png" },
] as const;

const LINKS: Partial<Record<DetailId, string>> = {
  tenzo: "https://tenzo.ee",
  platform: "https://app.tenzo.ee",
  drillin: "https://drillintechnologies.com",
};

const PARTS: Partial<Record<DetailId, { id: string; points: number }[]>> = {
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
const GPU_PARTS = [
  { id: "enhancer", points: 5, body: true },
  { id: "humans", points: 3, body: true },
  { id: "method", points: 3, body: false },
] as const;

const BACKUP_CODE_URL = "https://github.com/ImSteffi/ICP_backup";
const LINKEDIN_URL = "https://www.linkedin.com/in/steven-kristjan-rekand";

const TENZO_SPLAT: Splat = {
  id: "283a2ab0",
  src: "/ss/s?id=283a2ab0",
  titleKey: "viewer.splatA",
};

// ── Scroll helpers ───────────────────────────────────────────────────────

/** Writes the scroll progress of every [data-progress] element into --p (0 → 1). */
function useScrollProgress(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const tracked = Array.from(el.querySelectorAll<HTMLElement>("[data-progress]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      for (const node of tracked) {
        const rect = node.getBoundingClientRect();
        // 0 while the element's top sits at the viewport top, 1 once it has scrolled out.
        const p = -rect.top / Math.max(1, rect.height);
        node.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }
      el.setAttribute("data-scrolled", window.scrollY > 24 ? "true" : "false");
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [root]);
}

/** Sets data-in="true" on [data-reveal] elements the first time they scroll into view. */
function useReveal(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "true");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    el.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [root]);
}

/** Counts the leading number of `value` up from zero when it scrolls into view. */
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, numberText, rest] = match;
    const target = parseFloat(numberText.replace(",", "."));
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1500);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = `${Math.round(target * eased)}${rest}`;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function NewHome() {
  const { locale, setLocale, t } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<DetailId | null>(null);

  useScrollProgress(root);
  useReveal(root);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && active && !dialog.open) dialog.showModal();
  }, [active]);

  function close() {
    dialogRef.current?.close();
    setActive(null);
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

  const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as CSSProperties;

  return (
    <div ref={root} className={styles.page} data-scrolled="false">
      {/* Header */}
      <header className={styles.bar}>
        <Link href="/new" className={styles.brand}>
          Thymos
        </Link>
        <nav className={styles.nav} aria-label="Thymos">
          <a href="#work">{t("home2.nav.work")}</a>
          <a href="#now">{t("home2.nav.now")}</a>
          <a href="#services">{t("home2.nav.services")}</a>
          <a href="#about">{t("home2.nav.about")}</a>
        </nav>
        <div className={styles.barEnd}>
          <div className={styles.lang} role="group" aria-label={t("nav.langLabel")}>
            {(["en", "et"] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={styles.langBtn}
                aria-pressed={locale === code}
                aria-label={t(code === "en" ? "nav.langEn" : "nav.langEt")}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#contact" className={styles.barCta}>
            {t("home2.nav.cta")}
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className={styles.hero} data-progress aria-labelledby="home2-title">
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>{t("home2.hero.kicker")}</span>
            <h1 id="home2-title" className={styles.heroTitle}>
              {TITLES.map((n, i) => (
                <span key={n} className={styles.heroLine} style={delay(i)}>
                  <span>
                    {t(`hero.titles.${n}.before`)}
                    <strong>{t(`hero.titles.${n}.highlight`)}</strong>
                    {t(`hero.titles.${n}.after`)}
                  </span>
                </span>
              ))}
            </h1>
            <p className={styles.heroSub}>{t("home2.hero.sub")}</p>
            <div className={styles.heroActions}>
              <a href="#contact" className={styles.primary}>
                {t("home2.nav.cta")}
                <Arrow />
              </a>
              <a href="#work" className={styles.secondary}>
                {t("home2.hero.secondary")}
              </a>
            </div>
          </div>

          <figure className={styles.heroMedia}>
            <div className={styles.heroImages}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.heroPoints} src="/new/scan-points.webp" alt="" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.heroScan} src="/new/scan-doorway.webp" alt={t("home2.hero.imageLabel")} />
            </div>
            <figcaption className={styles.heroLabel}>{t("home2.hero.imageLabel")}</figcaption>
            <div className={styles.heroBadge}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/new/steven.jpg" alt="" width={96} height={96} />
              <span>
                <strong>{t("home2.hero.replyTitle")}</strong>
                {t("home2.hero.replyBody")}
              </span>
            </div>
          </figure>
        </section>

        {/* Proof numbers */}
        <section className={styles.stats} aria-label={t("home2.work.kicker")}>
          {STATS.map((id, i) => (
            <div key={id} className={styles.stat} data-reveal style={delay(i)}>
              <span className={styles.statBig}>
                <Counter key={locale} value={t(`home2.stats.${id}.big`)} />
              </span>
              <span className={styles.statLabel}>{t(`home2.stats.${id}.label`)}</span>
            </div>
          ))}
        </section>

        <section className={styles.partners} aria-label={t("home2.partners")}>
          <span className={styles.kicker}>{t("home2.partners")}</span>
          <ul>
            {PARTNERS.map((p) => (
              <li key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt="" />
                <span>{t(`partners.${p.id}`)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Now */}
        <section id="now" className={styles.now} aria-labelledby="home2-now">
          <div className={styles.nowHead}>
            <span className={styles.kicker}>
              <span className={styles.live} aria-hidden="true" />
              {t("home2.now.kicker")}
            </span>
            <h2 id="home2-now" className={styles.sectionTitle}>
              {t("home2.now.title")}
            </h2>
            <p className={styles.sectionSub}>{t("home2.now.sub")}</p>
          </div>
          <ol className={styles.nowList}>
            {NOW.map((id, i) => (
              <li key={id} className={styles.nowItem} data-reveal style={delay(i)}>
                <div className={styles.nowMeta}>
                  <span className={styles.nowOrg}>{t(`home2.now.items.${id}.org`)}</span>
                  <span className={styles.nowSince}>
                    {t("home2.now.since")} {t(`home2.now.items.${id}.since`)}
                  </span>
                </div>
                <h3 className={styles.nowRole}>{t(`home2.now.items.${id}.role`)}</h3>
                <p className={styles.nowBody}>{t(`home2.now.items.${id}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section id="work" className={styles.work} aria-labelledby="home2-work">
          <SectionHead id="home2-work" kicker={t("home2.work.kicker")} title={t("home2.work.title")} sub={t("home2.work.sub")} />
          <div className={styles.workGrid}>
            {WORK.map((card, i) => (
              <button
                key={card.id}
                type="button"
                className={`${styles.card} ${styles[card.size]}`}
                onClick={() => setActive(card.id)}
                aria-haspopup="dialog"
                data-reveal
                style={delay(i % 3)}
              >
                {card.image ? (
                  <span className={`${styles.cardMedia} ${card.imageFit === "contain" ? styles.cardMediaContain : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.image} alt="" loading="lazy" />
                  </span>
                ) : card.stat ? (
                  <span className={styles.cardStat}>
                    <span className={styles.cardStatBig}>{t(card.stat.big)}</span>
                    <span className={styles.cardStatLabel}>{t(card.stat.label)}</span>
                  </span>
                ) : card.logos ? (
                  <span className={styles.cardLogos}>
                    {card.logos.map((src) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt="" />
                    ))}
                  </span>
                ) : null}
                <span className={styles.cardBody}>
                  <span className={styles.cardTop}>
                    <span className={styles.cardKicker}>{t(`work.${card.id}.kicker`)}</span>
                    {card.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className={styles.cardLogo} src={card.logo} alt="" />
                    ) : null}
                  </span>
                  <span className={styles.cardTitle}>{t(`work.${card.id}.title`)}</span>
                  <span className={styles.cardLine}>{t(`work.${card.id}.line`)}</span>
                  <span className={styles.cardMore}>
                    {t("home2.work.more")}
                    <Plus />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className={styles.services} aria-labelledby="home2-services">
          <SectionHead
            id="home2-services"
            kicker={t("home2.services.kicker")}
            title={t("home2.services.title")}
            sub={t("home2.services.sub")}
          />
          <ul className={styles.serviceList}>
            {SERVICES.map((s, i) => (
              <li key={s.id} data-reveal style={delay(i)}>
                <button type="button" className={styles.service} onClick={() => setActive(s.proof)} aria-haspopup="dialog">
                  <span className={styles.serviceKicker}>{t(`services.${s.id}.kicker`)}</span>
                  <span className={styles.serviceTitle}>{t(`services.${s.id}.title`)}</span>
                  <span className={styles.servicePoints}>
                    <span>{t(`services.${s.id}.point1`)}</span>
                    <span>{t(`services.${s.id}.point2`)}</span>
                  </span>
                  <span className={styles.serviceMore}>
                    {t("home2.services.more")}
                    <Arrow />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section className={styles.process} aria-labelledby="home2-process">
          <SectionHead id="home2-process" kicker={t("home2.process.kicker")} title={t("home2.process.title")} />
          <ol className={styles.steps}>
            {STEPS.map((id, i) => (
              <li key={id} className={styles.step} data-reveal style={delay(i)}>
                <h3>{t(`hero.steps.${id}.title`)}</h3>
                <p>{t(`hero.steps.${id}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* About */}
        <section id="about" className={styles.about} aria-labelledby="home2-about">
          <figure className={styles.portrait} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/new/steven.jpg" alt={t("home2.about.photoAlt")} width={800} height={800} />
          </figure>
          <div className={styles.aboutCopy} data-reveal style={delay(1)}>
            <span className={styles.kicker}>{t("home2.about.kicker")}</span>
            <h2 id="home2-about" className={styles.sectionTitle}>
              {t("home2.about.title")}
            </h2>
            <p className={styles.aboutBody}>{t("home2.about.body")}</p>
            <p className={styles.aboutBody}>{t("hero.aboutBody")}</p>
            <a className={styles.secondary} href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              {t("home2.about.linkedin")}
            </a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={styles.contact} aria-labelledby="home2-contact">
          <div className={styles.contactHead} data-reveal>
            <span className={styles.kicker}>{t("home2.contact.kicker")}</span>
            <h2 id="home2-contact" className={styles.sectionTitle}>
              {t("home2.contact.title")}
            </h2>
            <p className={styles.sectionSub}>{t("home2.contact.body")}</p>
          </div>
          <div className={styles.contactPanel} data-reveal style={delay(1)}>
            <Inquiry />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>{t("home2.footer")}</span>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </footer>

      {/* Detail dialog for every card */}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="home2-dialog-title"
        onClose={() => setActive(null)}
        onClick={onDialogClick}
        onCancel={(event) => {
          if (document.pointerLockElement) event.preventDefault();
        }}
      >
        {active ? (
          <div className={styles.dialogBody}>
            <button type="button" className={styles.close} onClick={close}>
              {t("work.close")}
            </button>
            {active === "gpu" ? (
              <GpuDetail t={t} />
            ) : (
              <WorkDetail id={active} t={t} />
            )}
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

// ── Pieces ────────────────────────────────────────────────────────────────

type T = (key: string) => string;

function SectionHead({ id, kicker, title, sub }: { id: string; kicker: string; title: string; sub?: string }) {
  return (
    <div className={styles.sectionHead} data-reveal>
      <span className={styles.kicker}>{kicker}</span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {sub ? <p className={styles.sectionSub}>{sub}</p> : null}
    </div>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.part}>
      <h3 className={styles.partTitle}>{title}</h3>
      {children}
    </section>
  );
}

function Points({ prefix, count, t }: { prefix: string; count: number; t: T }) {
  if (count === 0) return null;
  return (
    <ul className={styles.points}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>{t(`${prefix}.point${i + 1}`)}</li>
      ))}
    </ul>
  );
}

function WorkDetail({ id, t }: { id: WorkId; t: T }) {
  const link = LINKS[id];
  const parts = PARTS[id];

  return (
    <>
      <p className={styles.dialogKicker}>{t(`work.${id}.kicker`)}</p>
      <h2 id="home2-dialog-title" className={styles.dialogTitle}>
        {t(`work.${id}.title`)}
      </h2>

      {id === "lawfirm" ? (
        <>
          <Part title={t("work.lawfirm.websites.title")}>
            <p className={styles.dialogCopy}>{t("work.lawfirm.websites.body")}</p>
          </Part>
          <Part title={t("work.lawfirm.backup.title")}>
            <p className={styles.dialogCopy}>{t("work.lawfirm.backup.body")}</p>
            <figure className={styles.figure}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/backup-app-illustration.svg" alt={t("work.lawfirm.backup.imageAlt")} />
              <figcaption>{t("work.lawfirm.backup.imageCaption")}</figcaption>
            </figure>
            <p className={styles.note}>
              {t("work.lawfirm.backup.codeNote")}{" "}
              <a className={styles.inlineLink} href={BACKUP_CODE_URL} target="_blank" rel="noreferrer">
                {t("work.lawfirm.backup.codeLink")}
              </a>
            </p>
          </Part>
        </>
      ) : id === "avatar" ? (
        <>
          <p className={styles.dialogCopy}>{t("work.avatar.intro")}</p>
          {AVATAR_STEPS.map((step) => (
            <Part key={step} title={t(`work.avatar.${step}.title`)}>
              <p className={styles.dialogCopy}>{t(`work.avatar.${step}.body`)}</p>
              {step === "motion" ? null : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={styles.dialogImage}
                  src={step === "skin" ? "/work/avatar/skin-inputs.jpg" : "/work/avatar/skin-dancing.jpg"}
                  alt={t(`work.avatar.${step}.mediaAlt`)}
                />
              )}
            </Part>
          ))}
          <p className={styles.note}>{t("work.avatar.note")}</p>
        </>
      ) : parts ? (
        parts.map((part) => (
          <Part key={part.id} title={t(`work.${id}.${part.id}.title`)}>
            <p className={styles.dialogCopy}>{t(`work.${id}.${part.id}.body`)}</p>
            <Points prefix={`work.${id}.${part.id}`} count={part.points} t={t} />
          </Part>
        ))
      ) : (
        <>
          <p className={styles.dialogCopy}>{t(`work.${id}.problem`)}</p>
          <p className={styles.dialogCopy}>{t(`work.${id}.solution`)}</p>
        </>
      )}

      {id === "tenzo" ? (
        <div className={styles.dialogScan}>
          <SplatStage splat={TENZO_SPLAT} compact />
        </div>
      ) : null}

      {link ? (
        <a className={styles.primary} href={link} target="_blank" rel="noreferrer">
          {t("work.visit")}
          <Arrow />
        </a>
      ) : null}
    </>
  );
}

function GpuDetail({ t }: { t: T }) {
  return (
    <>
      <p className={styles.dialogKicker}>{t("services.gpu.kicker")}</p>
      <h2 id="home2-dialog-title" className={styles.dialogTitle}>
        {t("services.gpu.title")}
      </h2>
      <p className={styles.dialogCopy}>{t("services.gpu.dialog.intro")}</p>
      {GPU_PARTS.map((part) => (
        <Part key={part.id} title={t(`services.gpu.dialog.${part.id}.title`)}>
          {part.body ? <p className={styles.dialogCopy}>{t(`services.gpu.dialog.${part.id}.body`)}</p> : null}
          <Points prefix={`services.gpu.dialog.${part.id}`} count={part.points} t={t} />
        </Part>
      ))}
      <p className={styles.note}>{t("services.gpu.dialog.note")}</p>
    </>
  );
}

function Arrow() {
  return (
    <svg className={styles.icon} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Plus() {
  return (
    <svg className={styles.icon} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
