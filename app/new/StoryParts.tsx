"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";

import { join, STORIES, storyDek, storyTitle, type Story, type StoryId, type T } from "./stories";
import styles from "./page.module.scss";

// Story cards and labels shared by the /new front page and the article pages.

const PORTRAIT = { src: "/new/steven-portrait.jpg", width: 1611, height: 2000 };

/** Steven's portrait; `sizes` is the rendered width so next/image serves a small file. */
export function Portrait({ alt, sizes, className }: { alt: string; sizes: string; className?: string }) {
  return <Image {...PORTRAIT} alt={alt} sizes={sizes} className={className} />;
}

/** Section label: uppercase mono text over a thin rule, with a dark segment above the text. */
export function Label({ id, children }: { id?: string; children: string }) {
  return (
    <div className={styles.rule}>
      <h2 id={id} className={styles.label}>
        {children}
      </h2>
    </div>
  );
}

export function Byline({ t, date }: { t: T; date?: string[] }) {
  return (
    <span className={styles.byline}>
      <span className={styles.bylineParts}>
        <span className={styles.author}>{t("home2.paper.byline")}</span>
        {date ? <span>{join(t, date)}</span> : null}
      </span>
    </span>
  );
}

export function StoryLabel({ story, t }: { story: Story; t: T }) {
  return <span className={styles.cat}>{t(story.label ?? `home2.paper.cat.${story.cat}`)}</span>;
}

export function Thumb({ story, t, className }: { story: Story; t: T; className: string }) {
  const light = story.fit === "contain" || story.logos;
  return (
    <span className={`${className} ${light ? styles.thumbLight : ""}`}>
      {story.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={story.image} alt="" loading="lazy" />
      ) : story.logos ? (
        <span className={styles.thumbLogos}>
          {story.logos.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" />
          ))}
        </span>
      ) : story.tile ? (
        <TypeTile big={t(story.tile.big)} small={t(story.tile.small)} />
      ) : (
        <GlassesMark />
      )}
    </span>
  );
}

export function SideStory({ id, t }: { id: StoryId; t: T }) {
  const story: Story = STORIES[id];
  return (
    <Link href={story.href} className={styles.sideStory}>
      <span className={styles.storyText}>
        <StoryLabel story={story} t={t} />
        <span className={styles.sideTitle}>{t(storyTitle(id))}</span>
        <span className={styles.sideDek}>{t(storyDek(id))}</span>
        <Byline t={t} date={story.date} />
      </span>
      <Thumb story={story} t={t} className={styles.sideThumb} />
    </Link>
  );
}

export function SmallStory({ id, t }: { id: StoryId; t: T }) {
  const story: Story = STORIES[id];
  return (
    <Link href={story.href} className={styles.smallStory}>
      <span className={styles.storyText}>
        <StoryLabel story={story} t={t} />
        <span className={styles.smallTitle}>{t(storyTitle(id))}</span>
        <span className={styles.smallDek}>{t(storyDek(id))}</span>
      </span>
      <Thumb story={story} t={t} className={styles.smallThumb} />
    </Link>
  );
}

/** A card with the image on top, as in the reference's "More from" row. */
export function CardStory({ id, t }: { id: StoryId; t: T }) {
  const story: Story = STORIES[id];
  return (
    <Link href={story.href} className={styles.cardStory}>
      <Thumb story={story} t={t} className={styles.cardThumb} />
      <StoryLabel story={story} t={t} />
      <span className={styles.cardTitle}>{t(storyTitle(id))}</span>
      <span className={styles.cardDek}>{t(storyDek(id))}</span>
      <Byline t={t} date={story.date} />
    </Link>
  );
}

// Reveal grid: cells dissolve in a diagonal wave, `--d` is each cell's step in the wave.
const REVEAL_SIDE = 5;
const REVEAL_CELLS = Array.from({ length: REVEAL_SIDE * REVEAL_SIDE }, (_, i) => (i % REVEAL_SIDE) + Math.floor(i / REVEAL_SIDE));

/**
 * Typographic tile for a story with no real image: a big figure over a mono label.
 * With optional `art` (gear cards' line drawings), the grid dissolves to show it while the card is active.
 */
export function TypeTile({ big, small, art }: { big?: string; small?: string; art?: ReactNode }) {
  if (!art) {
    return (
      <span className={styles.typeTile}>
        <span className={styles.typeBig}>{big}</span>
        <span className={styles.typeSmall}>{small}</span>
      </span>
    );
  }
  return (
    <span className={`${styles.typeTile} ${styles.revealTile}`}>
      <span className={styles.revealArt}>{art}</span>
      <span className={styles.revealCells} aria-hidden="true">
        {REVEAL_CELLS.map((d, i) => (
          <span key={i} style={{ "--d": d } as CSSProperties} />
        ))}
      </span>
      <span className={styles.revealStreak} aria-hidden="true" />
      {big ? <span className={styles.typeBig}>{big}</span> : null}
      {small ? <span className={styles.typeSmall}>{small}</span> : null}
    </span>
  );
}

/** Thumbnail mark for the smart-glasses inspection project, which has no image or logo. */
function GlassesMark() {
  return (
    <svg className={styles.thumbMark} viewBox="0 0 64 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="6" y="9" width="21" height="15" rx="6" />
        <rect x="37" y="9" width="21" height="15" rx="6" />
        <path d="M27 14c3-2.5 7-2.5 10 0M6 13L1 10M58 13l5-3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
