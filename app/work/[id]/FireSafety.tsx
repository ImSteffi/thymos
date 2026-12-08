"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";

import PaperFrame from "../../new/PaperFrame";
import { CardStory, Label, Portrait, SideStory, SmallStory } from "../../new/StoryParts";
import { SERVICES, serviceHref, serviceTitle, type StoryId } from "../../new/stories";
import paper from "../../new/page.module.scss";
import styles from "./FireSafety.module.scss";

// /work/firesafety as an article in the /new editorial style.

const SHORT = ["short1", "short2", "short3", "short4"] as const;
const GLASSES_POINTS = 4;
const PLATFORM_POINTS = 5;
const FINDINGS = [1, 2, 3] as const;
const TAGS = ["work.firesafety.article.tags.glasses", "home2.paper.cat.inspection", "home2.paper.cat.software"];

const FEATURED: StoryId[] = ["tenzo", "avatar", "drillin"];
const TRENDING: StoryId[] = ["platform", "webexpert", "district"];
const MORE: StoryId[] = ["avatar", "platform", "lawfirm"];

function Glasses() {
  return (
    <svg className={styles.glassesArt} viewBox="0 0 320 110" aria-hidden="true">
      <path className={styles.temple} d="M22 30 L4 24" />
      <path className={styles.temple} d="M298 30 L316 24" />
      <path
        className={styles.lens}
        d="M22 32 Q22 22 32 22 H134 Q146 22 145 34 L140 72 Q137 92 117 92 H54 Q35 92 31 74 Z"
      />
      <path
        className={styles.lens}
        d="M298 32 Q298 22 288 22 H186 Q174 22 175 34 L180 72 Q183 92 203 92 H266 Q285 92 289 74 Z"
      />
      <path className={styles.bridge} d="M145 36 Q160 27 175 36" />
      <circle className={styles.camera} cx="36" cy="33" r="4.5" />
      <circle className={styles.led} cx="284" cy="33" r="2.6" />
    </svg>
  );
}

/** Hero visual: the glasses on site, plus the platform drafting the report. */
function Hero() {
  const { t } = useLocale();

  return (
    <figure className={styles.hero}>
      <div className={styles.stage}>
        <span className={styles.rec}>REC</span>
        <Glasses />
        <div className={styles.dictation}>
          <span className={styles.mic} aria-hidden="true" />
          <span>{t("work.firesafety.mock.note")}</span>
        </div>
        <span className={styles.stageLabel}>{t("work.firesafety.glasses.label")}</span>
      </div>

      <span className={styles.plus} aria-hidden="true">
        +
      </span>

      <div className={styles.stage}>
        <div className={styles.app}>
          <div className={styles.appBar}>
            <span className={styles.appTitle}>{t("work.firesafety.mock.report")}</span>
            <span className={styles.badge}>{t("work.firesafety.mock.draft")}</span>
          </div>
          {FINDINGS.map((n) => (
            <div key={n} className={styles.finding}>
              <span className={styles.findingThumb} aria-hidden="true" />
              <div className={styles.findingText}>
                <strong>
                  {t("work.firesafety.mock.finding")} {n}
                </strong>
                <span className={styles.line} />
                <span className={`${styles.line} ${styles.lineShort}`} />
                <span className={styles.chip}>{t("work.firesafety.mock.rule")} §</span>
              </div>
            </div>
          ))}
        </div>
        <span className={styles.stageLabel}>{t("work.firesafety.platform.label")}</span>
      </div>
    </figure>
  );
}

export default function FireSafety() {
  const { t } = useLocale();
  const a = (key: string) => t(`work.firesafety.article.${key}`);

  return (
    <PaperFrame base="/new">
      <main className={styles.main}>
        <header className={styles.head}>
          <span className={`${paper.cat} ${paper.catAccent}`}>{t("home2.paper.cat.inspection")}</span>
          <h1 className={styles.title}>{t("work.firesafety.title")}</h1>
          <p className={styles.dek}>{a("dek")}</p>
          <div className={styles.meta}>
            <span className={styles.author}>
              <Portrait alt="" sizes="36px" className={styles.avatar} />
              <span>
                <span className={styles.authorName}>{t("home2.paper.byline")}</span>
                <span className={styles.authorRole}>{t("home2.paper.role")}</span>
              </span>
            </span>
            <span className={styles.status}>{a("status")}</span>
          </div>
          <div className={styles.tags}>
            <span className={paper.label}>{t("home2.paper.tagsLabel")}</span>
            <ul>
              {TAGS.map((key) => (
                <li key={key}>{t(key)}</li>
              ))}
            </ul>
          </div>
        </header>

        <Hero />

        <div className={styles.columns}>
          <article className={styles.body}>
            <aside className={styles.short} aria-labelledby="article-short">
              <h2 id="article-short" className={paper.label}>
                {a("inShort")}
              </h2>
              <ul>
                {SHORT.map((key) => (
                  <li key={key}>{a(key)}</li>
                ))}
              </ul>
            </aside>

            <p>{t("work.firesafety.problem")}</p>
            <p>{a("how")}</p>

            <h2>{a("site")}</h2>
            <ul className={styles.points}>
              {Array.from({ length: GLASSES_POINTS }, (_, i) => (
                <li key={i}>{t(`work.firesafety.glasses.point${i + 1}`)}</li>
              ))}
            </ul>

            <h2>{a("office")}</h2>
            <ul className={styles.points}>
              {Array.from({ length: PLATFORM_POINTS }, (_, i) => (
                <li key={i}>{t(`work.firesafety.platform.point${i + 1}`)}</li>
              ))}
            </ul>

            <h2>{a("stands")}</h2>
            <p>{a("standsBody")}</p>

            <div className={styles.cta}>
              <span className={styles.ctaTitle}>{t("work.ctaTitle")}</span>
              <Link href="/new#contact" className={paper.accent}>
                {t("home2.contact.start")}
              </Link>
            </div>
          </article>

          <aside className={styles.sidebar}>
            <Label>{t("home2.paper.featured")}</Label>
            <ul className={paper.side}>
              {FEATURED.map((id) => (
                <li key={id}>
                  <SideStory id={id} t={t} />
                </li>
              ))}
            </ul>
            <div className={styles.sideBlock}>
              <Label>{t("home2.paper.trending")}</Label>
              <ul className={styles.trending}>
                {TRENDING.map((id) => (
                  <li key={id}>
                    <SmallStory id={id} t={t} />
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className={styles.writer} aria-label={t("home2.paper.writtenBy")}>
          <Portrait alt="" sizes="48px" className={styles.writerAvatar} />
          <span>
            <span className={styles.authorName}>
              {t("home2.paper.writtenBy")} {t("home2.paper.byline")}
            </span>
            <span className={styles.authorRole}>{t("home2.paper.role")}</span>
          </span>
        </section>

        <section className={styles.more} aria-labelledby="article-more">
          <div className={styles.moreHead}>
            <Label id="article-more">{`${t("home2.paper.moreFrom")} ${t("home2.paper.byline")}`}</Label>
            <Link href="/new#services" className={styles.viewAll}>
              {t("home2.paper.viewAll")}
            </Link>
          </div>
          <ul className={styles.moreList}>
            {MORE.map((id) => (
              <li key={id}>
                <CardStory id={id} t={t} />
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.start} aria-labelledby="article-start">
          <h2 id="article-start" className={paper.label}>
            {t("home2.paper.startHere")}
          </h2>
          <p>{t("home2.hero.sub")}</p>
          <ul>
            {SERVICES.map((id) => (
              <li key={id}>
                <Link href={serviceHref("/new", id)}>{t(serviceTitle(id))}</Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </PaperFrame>
  );
}
