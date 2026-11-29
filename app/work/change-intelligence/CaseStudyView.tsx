"use client";

import Link from "next/link";

import { useLocale } from "@/components/LocaleProvider";

import { CONTENT } from "./content";
import styles from "./page.module.scss";

export default function CaseStudyView({ showPreviewBadge }: { showPreviewBadge: boolean }) {
  const { locale, setLocale, t } = useLocale();
  const c = CONTENT[locale === "et" ? "et" : "en"];
  const maxSeconds = Math.max(c.kernel.before.seconds, c.kernel.after.seconds);

  return (
    <div className={styles.page}>
      <header className={styles.mast}>
        <Link href="/" className={styles.back}>
          ← {t("brand.name")}
        </Link>
        {showPreviewBadge ? <span className={styles.previewBadge}>{c.preview}</span> : null}
        <div className={styles.lang} role="group" aria-label={t("nav.langLabel")}>
          {(["en", "et"] as const).map((code) => (
            <button
              key={code}
              type="button"
              className={`${styles.langBtn} ${locale === code ? styles.langActive : ""}`}
              onClick={() => setLocale(code)}
              aria-pressed={locale === code}
              aria-label={t(code === "en" ? "nav.langEn" : "nav.langEt")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={code === "en" ? "/icons/united_kingdom_flag.png" : "/icons/estonia_flag.png"}
                alt=""
                width={22}
                height={16}
                className={styles.langFlag}
              />
            </button>
          ))}
        </div>
      </header>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="cs-title">
          <div className={`${styles.cell} ${styles.lead}`}>
            <span className={styles.kicker}>{c.kicker}</span>
            <div className={styles.leadText}>
              <h1 id="cs-title" className={styles.title}>
                {c.title} <span className={styles.emphasis}>{c.titleHighlight}</span>
              </h1>
              <p className={styles.sub}>{c.sub}</p>
            </div>
            <ul className={styles.tags}>
              {c.meta.map((m) => (
                <li key={m} className={styles.tag}>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.report}>
            <span className={styles.reportLabel}>
              <span className={styles.dot} aria-hidden="true" />
              {c.report.label}
            </span>
            <dl className={styles.reportList}>
              {c.report.items.map((item) => (
                <div key={item.q} className={styles.reportItem}>
                  <dt>{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Stats */}
        <section className={styles.stats} aria-label="Results">
          {c.stats.map((s) => (
            <div key={s.label} className={`${styles.cell} ${styles.stat}`}>
              <span className={styles.statBig}>{s.big}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </section>

        {/* Change map */}
        <section className={styles.mapBlock} aria-labelledby="cs-map">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.plan.kicker}</span>
            <h2 id="cs-map" className={styles.blockTitle}>
              {c.plan.title}
            </h2>
            <p className={styles.blockSub}>{c.plan.sub}</p>
            <ul className={styles.legend}>
              <li><span className={`${styles.swatch} ${styles.swMoved}`} />{c.plan.legend.moved}</li>
              <li><span className={`${styles.swatch} ${styles.swAdded}`} />{c.plan.legend.added}</li>
              <li><span className={`${styles.swatch} ${styles.swRemoved}`} />{c.plan.legend.removed}</li>
              <li><span className={`${styles.swatch} ${styles.swAppearance}`} />{c.plan.legend.appearance}</li>
              <li><span className={`${styles.swatch} ${styles.swMissed}`} />{c.plan.legend.missed}</li>
            </ul>
          </div>

          <div className={`${styles.cell} ${styles.mapCell}`}>
            <svg viewBox="0 0 600 400" className={styles.plan} role="img" aria-label={c.plan.title}>
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" className={styles.gridLine} />
                </pattern>
                <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" className={styles.arrowHead} />
                </marker>
              </defs>

              {/* floor */}
              <rect x="20" y="20" width="560" height="360" fill="url(#grid)" />
              {/* walls with door gap (bottom left) */}
              <path d="M 20 20 H 580 V 380 H 140 M 70 380 H 20 V 20" className={styles.wall} />
              {/* window (top right) */}
              <line x1="430" y1="20" x2="560" y2="20" className={styles.window} />
              <text x="495" y="14" className={styles.planLabel} textAnchor="middle">{c.plan.labels.window}</text>
              {/* door */}
              <path d="M 70 380 A 70 70 0 0 1 140 310" className={styles.door} />
              <text x="105" y="396" className={styles.planLabel} textAnchor="middle">{c.plan.labels.door}</text>

              {/* static furniture */}
              <rect x="40" y="40" width="150" height="110" rx="4" className={styles.furniture} />
              <text x="115" y="100" className={styles.planLabelMuted} textAnchor="middle">{c.plan.labels.bed}</text>
              <rect x="380" y="322" width="180" height="48" rx="3" className={styles.furniture} />
              <text x="470" y="351" className={styles.planLabelMuted} textAnchor="middle">{c.plan.labels.desk}</text>

              {/* appearance: poster on wall above desk */}
              <line x1="420" y1="378" x2="520" y2="378" className={styles.appearance} />
              <text x="470" y="312" className={styles.planLabelAppearance} textAnchor="middle">{c.plan.labels.poster}</text>

              {/* removed: lamp in corner by bed */}
              <circle cx="215" cy="45" r="14" className={styles.removed} />
              <path d="M 205 35 L 225 55 M 225 35 L 205 55" className={styles.removedX} />
              <text x="240" y="50" className={styles.planLabelRemoved}>{c.plan.labels.lamp}</text>

              {/* moved: chair */}
              <rect x="300" y="250" width="36" height="36" rx="4" className={styles.ghost} />
              <rect x="372" y="168" width="36" height="36" rx="4" className={styles.moved} />
              <line x1="324" y1="256" x2="380" y2="208" className={styles.moveArrow} markerEnd="url(#arrow)" />
              <text x="412" y="225" className={styles.planLabelMoved}>{c.plan.labels.chair}</text>

              {/* added: box by radiator */}
              <rect x="470" y="36" width="56" height="44" rx="3" className={styles.added} />
              <text x="498" y="100" className={styles.planLabelAdded} textAnchor="middle">{c.plan.labels.box}</text>

              {/* missed: book */}
              <rect x="110" y="250" width="22" height="16" rx="2" className={styles.missed} />
              <text x="142" y="262" className={styles.planLabelMuted}>{c.plan.labels.book}</text>
            </svg>
          </div>
        </section>

        {/* Problem */}
        <section className={styles.split} aria-labelledby="cs-problem">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.problem.kicker}</span>
            <h2 id="cs-problem" className={styles.blockTitle}>
              {c.problem.title}
            </h2>
          </div>
          <p className={styles.prose}>{c.problem.body}</p>
        </section>

        {/* Pipeline */}
        <section className={styles.block} aria-labelledby="cs-pipeline">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.pipeline.kicker}</span>
            <h2 id="cs-pipeline" className={styles.blockTitle}>
              {c.pipeline.title}
            </h2>
          </div>
          <ol className={styles.pipeline}>
            {c.pipeline.steps.map((step) => (
              <li key={step.title} className={`${styles.cell} ${styles.step} ${step.own ? styles.stepOwn : ""}`}>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardLine}>{step.body}</p>
                <span className={styles.runs}>{step.runs}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Test design */}
        <section className={styles.block} aria-labelledby="cs-test">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.test.kicker}</span>
            <h2 id="cs-test" className={styles.blockTitle}>
              {c.test.title}
            </h2>
            <p className={styles.blockSub}>{c.test.sub}</p>
          </div>
          <div className={styles.grid3}>
            {c.test.scans.map((scan) => (
              <article key={scan.id} className={`${styles.cell} ${styles.scan}`}>
                <span className={styles.scanId}>{scan.id}</span>
                <h3 className={styles.cardTitle}>{scan.title}</h3>
                <p className={styles.cardLine}>{scan.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Truth table */}
        <section className={styles.block} aria-labelledby="cs-table">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.table.kicker}</span>
            <h2 id="cs-table" className={styles.blockTitle}>
              {c.table.title}
            </h2>
          </div>
          <div className={`${styles.cell} ${styles.tableCell}`}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {c.table.head.map((h, i) => (
                    <th key={i} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.table.rows.map((row) => (
                  <tr key={row.change}>
                    <th scope="row">{row.change}</th>
                    <td>{row.truth}</td>
                    <td>{row.said}</td>
                    <td className={styles.num}>{row.error}</td>
                    <td>
                      <span className={`${styles.pill} ${row.status === "ok" ? styles.pillOk : styles.pillMiss}`}>
                        {row.status === "ok" ? "✓" : "✗"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.tableNote}>{c.table.note}</p>
          </div>
        </section>

        {/* Kernel */}
        <section className={styles.split} aria-labelledby="cs-kernel">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.kernel.kicker}</span>
            <h2 id="cs-kernel" className={styles.blockTitle}>
              {c.kernel.title}
            </h2>
            <p className={styles.blockSub}>{c.kernel.sub}</p>
          </div>
          <div className={`${styles.cell} ${styles.bench}`}>
            {[c.kernel.before, c.kernel.after].map((bar, i) => (
              <div key={bar.label} className={styles.benchRow}>
                <div className={styles.benchHead}>
                  <span>{bar.label}</span>
                  <span className={styles.num}>{bar.seconds.toFixed(1)} s</span>
                </div>
                <div className={styles.benchTrack}>
                  <div
                    className={`${styles.benchBar} ${i === 1 ? styles.benchFast : ""}`}
                    style={{ width: `${(bar.seconds / maxSeconds) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div className={styles.benchFoot}>
              <span className={styles.speedup}>{c.kernel.speedup}</span>
              <span className={styles.check}>✓ {c.kernel.check}</span>
            </div>
          </div>
        </section>

        {/* Generated report */}
        <section className={styles.block} aria-labelledby="cs-report">
          <div className={styles.blockHead}>
            <span className={styles.kicker}>{c.generated.kicker}</span>
            <h2 id="cs-report" className={styles.blockTitle}>
              {c.generated.title}
            </h2>
          </div>
          <div className={styles.terminal}>
            {c.generated.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>

        {/* Limits / next */}
        <section className={styles.grid2}>
          <div className={styles.cell}>
            <h2 className={styles.cardTitle}>{c.limits.title}</h2>
            <ul className={styles.points}>
              {c.limits.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.cell}>
            <h2 className={styles.cardTitle}>{c.next.title}</h2>
            <ul className={styles.points}>
              {c.next.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className={`${styles.cell} ${styles.cta}`}>
          <div>
            <h2 className={styles.ctaTitle}>{c.cta.title}</h2>
            <p className={styles.ctaBody}>{c.cta.body}</p>
          </div>
          <Link href="/#inquiry" className={styles.ctaButton}>
            {c.cta.button} →
          </Link>
        </section>
      </main>
    </div>
  );
}
