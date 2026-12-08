"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";

import PaperFrame from "../../new/PaperFrame";
import { Portrait } from "../../new/StoryParts";
import paper from "../../new/page.module.scss";
import article from "../../work/[id]/FireSafety.module.scss";
import { GEAR_LISTS, type GearPageId } from "../gear";
import styles from "./page.module.scss";

// /gear/<id>: a plain list on the /work/firesafety article frame.

export default function GearArticle({ id }: { id: GearPageId }) {
  const { t } = useLocale();
  const g = (key: string) => t(`gearPage.${id}.${key}`);

  return (
    <PaperFrame base="/new">
      <main className={article.main}>
        <header className={article.head}>
          <span className={`${paper.cat} ${paper.catAccent}`}>{t("home2.paper.gear.label")}</span>
          <h1 className={article.title}>{t(`home2.paper.gear.items.${id}.title`)}</h1>
          <p className={article.dek}>{g("intro")}</p>
          <div className={article.meta}>
            <span className={article.author}>
              <Portrait alt="" sizes="36px" className={article.avatar} />
              <span>
                <span className={article.authorName}>{t("home2.paper.byline")}</span>
                <span className={article.authorRole}>{t("home2.paper.role")}</span>
              </span>
            </span>
          </div>
        </header>

        <article className={styles.body}>
          {GEAR_LISTS[id].map(({ group, note, items }) => (
            <section key={group ?? "list"} aria-label={group ? g(`groups.${group}`) : undefined}>
              {group ? <h2>{g(`groups.${group}`)}</h2> : null}
              {note ? <p className={styles.note}>{g(`notes.${group}`)}</p> : null}
              <ul className={styles.list}>
                {items.map(({ key, name, result }) => (
                  <li key={key}>
                    <span className={styles.name}>{name}</span>
                    <span className={styles.line}>{g(`items.${key}`)}</span>
                    {result ? (
                      <span className={styles.result}>
                        <span className={styles.resultLabel}>{t("gearPage.result")}</span> {g(`results.${key}`)}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <Link href="/new#gear" className={styles.back}>
            ← {t("gearPage.back")}
          </Link>
        </article>
      </main>
    </PaperFrame>
  );
}
