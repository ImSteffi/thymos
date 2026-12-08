"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { useLocale } from "@/components/LocaleProvider";

import { isGearPage } from "../gear/gear";

import AboutProcess from "./AboutProcess";
import ContactFlow from "./ContactFlow";
import { gearArt, type GearId } from "./GearArt";
import PaperFrame from "./PaperFrame";
import { workArt } from "./WorkArt";
import {
  Byline,
  Label,
  SideStory,
  SmallStory,
  StoryLabel,
  TypeTile,
} from "./StoryParts";
import {
  SERVICE_LINKS,
  SERVICES,
  serviceTitle,
  SINCE,
  STORIES,
  type ServiceId,
  type StoryId,
  type T,
} from "./stories";
import styles from "./page.module.scss";

// ── Front-page slots ──────────────────────────────────────────────────────
// The lead from the positioning doc; side column and Trending as on the earlier front page.

const LEAD = "district" satisfies StoryId;
const SIDE: StoryId[] = ["avatar", "reality"];
const TRENDING: StoryId[] = ["tenzo", "firesafety", "drillin"];

// Tools used across the work, listed in About. Product names, not translated.
const TOOLS = [
  "LiDAR · PortalCam",
  "Gaussian splatting",
  "gsplat",
  "CUDA",
  "PyTorch",
  "SMPL-X",
  "USDZ · RealityKit",
  "World Labs Atlas",
  "Blender",
  "Next.js",
  "React",
  "TypeScript",
  "LLMs · Claude agents",
];

// Gear: the workstation and the agent pipelines the work runs on, one row of cards.
const GEAR: GearId[] = ["workstation", "factory", "skills", "evals"];

const isTouch = () => window.matchMedia("(hover: none)").matches;

// On touch screens a card's drawing reveals while the card is in view (pointers use CSS hover).
function useTouchReveal<T extends Element>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || !isTouch()) return;
    const io = new IntersectionObserver(([entry]) => setRevealed(entry.isIntersecting), { threshold: 0.75 });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  return { ref, revealed, setRevealed };
}

// One gear card; cards with a /gear page link to it. Its line drawing reveals on hover and keyboard
// focus (CSS); on touch screens it reveals when the tile scrolls into view, or on tap when the card
// is not a link.
function GearItem({ id, t }: { id: GearId; t: T }) {
  const art = gearArt[id];
  const href = isGearPage(id) ? `/gear/${id}` : null;
  const { ref, revealed, setRevealed } = useTouchReveal<HTMLLIElement>(Boolean(art));

  const content = (
    <>
      <span className={styles.storyText}>
        <span className={styles.sideTitle}>{t(`home2.paper.gear.items.${id}.title`)}</span>
        <span className={styles.sideDek}>{t(`home2.paper.gear.items.${id}.body`)}</span>
      </span>
      <span className={styles.gearThumb}>
        <TypeTile
          big={t(`home2.paper.gear.items.${id}.big`)}
          small={t(`home2.paper.gear.items.${id}.small`)}
          art={art}
        />
      </span>
    </>
  );

  return (
    <li ref={ref}>
      {href ? (
        <Link href={href} className={styles.gearItem} data-revealed={revealed || undefined}>
          {content}
        </Link>
      ) : (
        <div
          className={styles.gearItem}
          tabIndex={art ? 0 : undefined}
          data-revealed={revealed || undefined}
          onClick={() => {
            if (art && isTouch()) setRevealed((r) => !r);
          }}
        >
          {content}
        </div>
      )}
    </li>
  );
}

// One Services row: title and line, with its drawing big and bare behind them on the right,
// taking no layout width.
function ServiceItem({ id, t }: { id: ServiceId; t: T }) {
  return (
    <li id={`services-${id}`}>
      <Link href={SERVICE_LINKS[id]} className={styles.serviceRow}>
        <span className={styles.offerName}>{t(serviceTitle(id))}</span>
        <span className={styles.offerLine}>{t(`home2.paper.services.items.${id}.line`)}</span>
        <span className={styles.serviceArt} aria-hidden="true">
          {workArt[id]}
        </span>
      </Link>
    </li>
  );
}

// CV material for the About section.
const NOW = ["webexpert", "drillin", "thymos", "local3dgs"] as const;

const PARTNERS = [
  { id: "web_expert", src: "/icons/web_expert.png" },
  { id: "drillin", src: "/icons/drillin.png" },
  { id: "ryde_clothing", src: "/icons/ryde_clothing.jpg" },
  { id: "new_web_tec", src: "/icons/new_web_tec.png" },
  { id: "limegrow", src: "/icons/limegrow.png" },
] as const;

// Drawn as SVG: Windows browsers show the flag emoji as the letters "EE".
function EstonianFlag({ label }: { label: string }) {
  return (
    <svg className={styles.flag} viewBox="0 0 33 21" role="img" aria-label={label}>
      <rect width="33" height="7" fill="#0072ce" />
      <rect y="7" width="33" height="7" fill="#000" />
      <rect y="14" width="33" height="7" fill="#fff" />
      <rect x="0.5" y="0.5" width="32" height="20" fill="none" stroke="var(--line-strong)" />
    </svg>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function NewHome() {
  const { t } = useLocale();
  const lead = STORIES[LEAD];

  return (
    <PaperFrame base="">
      <main className={styles.main}>
        {/* Lead story with the side column */}
        <section className={styles.lead} aria-labelledby="new-lead">
          <Link href={lead.href} className={styles.leadStory}>
            <span className={styles.leadText}>
              <StoryLabel story={lead} t={t} />
              <h1 id="new-lead" className={styles.leadTitle}>
                {t("home2.paper.lead.title")}
              </h1>
              <span className={styles.leadDek}>{t("home2.paper.lead.dek")}</span>
              <Byline t={t} />
            </span>
            <span className={styles.leadImage}>
              <TypeTile big={t(lead.tile.big)} small={t(lead.tile.small)} />
            </span>
          </Link>
          <ul className={styles.side}>
            {SIDE.map((id) => (
              <li key={id}>
                <SideStory id={id} t={t} />
              </li>
            ))}
          </ul>
        </section>

        {/* Trending */}
        <section className={styles.block} aria-labelledby="new-trending">
          <Label id="new-trending">{t("home2.paper.trending")}</Label>
          <ul className={`${styles.trending} ${styles.trendingBare}`}>
            {TRENDING.map((id) => (
              <li key={id}>
                <SmallStory id={id} t={t} />
              </li>
            ))}
          </ul>
        </section>

        {/* Services: one row per core service; its drawing floats in on hover or focus */}
        <section id="services" className={styles.block} aria-labelledby="new-services">
          <Label id="new-services">{t("home2.paper.services.label")}</Label>
          <ul className={styles.services}>
            {SERVICES.map((id) => (
              <ServiceItem key={id} id={id} t={t} />
            ))}
          </ul>
        </section>

        {/* Gear */}
        <section id="gear" className={styles.block} aria-labelledby="new-gear">
          <Label id="new-gear">{t("home2.paper.gear.label")}</Label>
          <ul
            className={styles.gear}
            style={{ "--tile-chars": Math.max(...GEAR.map((id) => t(`home2.paper.gear.items.${id}.big`).length)) } as CSSProperties}
          >
            {GEAR.map((id) => (
              <GearItem key={id} id={id} t={t} />
            ))}
          </ul>
        </section>

        {/* Contact: a call to action that opens a one-question-at-a-time flow */}
        <section id="contact" className={styles.block} aria-labelledby="new-contact">
          <Label id="new-contact">{t("home2.contact.kicker")}</Label>
          <ContactFlow />
        </section>

        {/* About: the process row, then the compact CV */}
        <section id="about" className={styles.block} aria-labelledby="new-about">
          <Label>{t("home2.paper.aboutLabel")}</Label>
          <h2 id="new-about" className={styles.aboutTitle}>
            {t("home2.about.title")}
          </h2>
          <p className={styles.aboutRole}>{t("home2.about.role")}</p>
          <AboutProcess t={t} />
          <div className={styles.resume}>
            <div className={styles.cv}>
              <h3 id="now" className={styles.cvHead}>
                {t("home2.now.kicker")}
              </h3>
              <ul className={styles.cvList}>
                {NOW.map((id) => (
                  <li key={id}>
                    <span className={styles.cvRole}>
                      {t(`home2.now.items.${id}.role`)}, {t(`home2.now.items.${id}.org`)}
                    </span>
                    <span className={styles.cvMeta}>
                      {t(SINCE)} {t(`home2.now.items.${id}.since`)}
                    </span>
                  </li>
                ))}
                <li>
                  <Link href="/work/earlier" className={styles.cvRole}>
                    {t("work.earlier.title")}
                  </Link>
                  <span className={styles.cvMeta}>{t("home2.paper.date.earlier")}</span>
                </li>
              </ul>
            </div>
            <div className={styles.cv}>
              <h3 className={styles.cvHead}>{t("home2.paper.tools")}</h3>
              <p className={styles.cvTools}>{TOOLS.join(" · ")}</p>

              <h3 className={styles.cvHead}>{t("home2.about.location.title")}</h3>
              <p className={styles.aboutPlace}>
                <EstonianFlag label={t("home2.about.location.flag")} />
                {t("home2.about.location.place")}
              </p>
            </div>
            <div className={styles.cv}>
              <h3 className={styles.cvHead}>{t("home2.partners")}</h3>
              <ul className={styles.partners}>
                {PARTNERS.map((p) => (
                  <li key={p.id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.src} alt="" />
                    <span>{t(`partners.${p.id}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </PaperFrame>
  );
}
