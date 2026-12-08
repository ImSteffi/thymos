"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { useLocale } from "@/components/LocaleProvider";
import { WORK_IDS } from "@/lib/work";

import { headline, mono, text, ui } from "./fonts";
import {
  LINKEDIN_URL,
  SERVICES,
  serviceHref,
  serviceTitle,
  STORIES,
  storyDek,
  storyTitle,
  type StoryId,
} from "./stories";
import styles from "./page.module.scss";

// The editorial frame shared by /new and the article pages: theme, masthead with search,
// nav with dropdowns, call band and footer. `base` prefixes in-page links ("" on /new, "/new" elsewhere).

// Stored light/dark choice. Without one the page follows prefers-color-scheme (in CSS).
const THEME_KEY = "thymos-new-theme";
// Runs before the page paints, so a stored choice never flashes the other theme.
const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.currentScript.parentElement.setAttribute("data-theme",t)}catch(e){}`;

type Menu = "work" | "services";

export default function PaperFrame({ base, children }: { base: "" | "/new"; children: ReactNode }) {
  const { locale, setLocale, t } = useLocale();
  const pageRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const menuButtons = useRef<Record<Menu, HTMLButtonElement | null>>({ work: null, services: null });
  const [menu, setMenu] = useState<Menu | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);

  // The theme attribute is set by THEME_SCRIPT and the toggle, not by React.
  useEffect(() => {
    const chosen = pageRef.current?.getAttribute("data-theme");
    setDark(chosen ? chosen === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    pageRef.current?.setAttribute("data-theme", next);
    setDark(!dark);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  // Open dropdowns close on Escape (focus back on their button) and on a click outside the nav.
  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(null);
      menuButtons.current[menu]?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu]);

  // "/" jumps to the search field, as the hint in the field says.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      event.preventDefault();
      setDrawer(true);
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Client-side search over every story.
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const entries = (Object.keys(STORIES) as StoryId[]).map((id) => ({
      key: id,
      href: STORIES[id].href,
      label: t(`home2.paper.cat.${STORIES[id].cat}`),
      title: t(storyTitle(id)),
      dek: t(storyDek(id)),
    }));
    return entries.filter((e) => `${e.label} ${e.title} ${e.dek}`.toLowerCase().includes(q));
  }, [query, t]);

  const closeAll = () => {
    setMenu(null);
    setDrawer(false);
    setQuery("");
  };
  const toggle = (id: Menu) => setMenu((current) => (current === id ? null : id));
  const year = new Date().getFullYear();

  return (
    <div
      ref={pageRef}
      className={`${styles.page} ${headline.variable} ${text.variable} ${ui.variable} ${mono.variable}`}
      data-drawer={drawer ? "open" : "closed"}
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />

      {/* Masthead: search, wordmark, social and contact */}
      <header className={styles.masthead}>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={drawer}
          aria-controls="new-drawer"
          aria-label={t(drawer ? "home2.paper.closeMenu" : "home2.paper.menu")}
          onClick={() => setDrawer((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={styles.search} role="search">
          <SearchIcon />
          <input
            ref={searchRef}
            type="search"
            value={query}
            placeholder={t("home2.paper.search")}
            aria-label={t("home2.paper.search")}
            aria-controls="new-search-results"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
          />
          <kbd className={styles.searchKey}>{t("home2.paper.searchKey")}</kbd>
          {query.trim() ? (
            <div id="new-search-results" className={styles.results} aria-live="polite">
              {results.length ? (
                <ul>
                  {results.map((r) => (
                    <li key={r.key}>
                      <Link href={r.href} onClick={closeAll}>
                        <span className={styles.cat}>{r.label}</span>
                        <span className={styles.resultTitle}>{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{t("home2.paper.noResults")}</p>
              )}
            </div>
          ) : null}
        </div>

        <Link href="/new" className={styles.wordmark}>
          Thymos
        </Link>

        <div className={styles.mastEnd}>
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
          <button
            type="button"
            className={styles.themeBtn}
            aria-pressed={dark}
            aria-label={t("home2.paper.theme")}
            onClick={toggleTheme}
          >
            <MoonIcon />
            <SunIcon />
          </button>
          <a
            className={styles.social}
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t("nav.linkedin")}
          >
            <LinkedInIcon />
          </a>
          <a href={`${base}#contact`} className={styles.mastCta}>
            {t("home2.nav.contact")}
          </a>
        </div>
      </header>

      {/* Section nav with Work and Services dropdowns */}
      <nav ref={navRef} id="new-drawer" className={styles.nav} aria-label="Thymos">
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <button
              ref={(node) => {
                menuButtons.current.work = node;
              }}
              type="button"
              className={styles.navLink}
              aria-expanded={menu === "work"}
              aria-controls="new-menu-work"
              onClick={() => toggle("work")}
            >
              {t("home2.nav.work")}
              <Chevron />
            </button>
            <ul id="new-menu-work" className={styles.menu} hidden={menu !== "work"}>
              {WORK_IDS.map((id) => (
                <li key={id}>
                  <Link href={`/work/${id}`} className={styles.menuLink} onClick={closeAll}>
                    {t(`work.${id}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className={styles.navItem}>
            <button
              ref={(node) => {
                menuButtons.current.services = node;
              }}
              type="button"
              className={styles.navLink}
              aria-expanded={menu === "services"}
              aria-controls="new-menu-services"
              onClick={() => toggle("services")}
            >
              {t("home2.nav.services")}
              <Chevron />
            </button>
            <ul id="new-menu-services" className={styles.menu} hidden={menu !== "services"}>
              {SERVICES.map((id) => (
                <li key={id}>
                  <a href={serviceHref(base, id)} className={styles.menuLink} onClick={closeAll}>
                    {t(serviceTitle(id))}
                  </a>
                </li>
              ))}
            </ul>
          </li>
          <li className={styles.navItem}>
            <Link href="/3d" className={styles.navLink} onClick={closeAll}>
              {t("home2.paper.threeD")}
            </Link>
          </li>
          <li className={styles.navItem}>
            <a href={`${base}#now`} className={styles.navLink} onClick={closeAll}>
              {t("home2.nav.now")}
            </a>
          </li>
          <li className={styles.navItem}>
            <a href={`${base}#about`} className={styles.navLink} onClick={closeAll}>
              {t("home2.nav.about")}
            </a>
          </li>
          <li className={styles.navItem}>
            <a href={`${base}#contact`} className={styles.navLink} onClick={closeAll}>
              {t("home2.nav.contact")}
            </a>
          </li>
        </ul>
      </nav>


      {children}

      {/* Call band: just the two buttons, centred */}
      <div className={`${styles.band} ${styles.actions}`}>
        <a href={`${base}#contact`} className={styles.accent}>
          {t("home2.contact.start")}
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={styles.outline}>
          {t("home2.about.linkedin")}
        </a>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Link href="/new" className={styles.footerMark}>
              Thymos
            </Link>
            <p>{t("home2.hero.sub")}</p>
          </div>
          <div className={styles.footerCol}>
            <h2>{t("home2.nav.services")}</h2>
            <ul>
              {SERVICES.map((id) => (
                <li key={id}>
                  <a href={serviceHref(base, id)}>{t(serviceTitle(id))}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h2>{t("home2.nav.work")}</h2>
            <ul>
              {WORK_IDS.map((id) => (
                <li key={id}>
                  <Link href={`/work/${id}`}>{t(`work.${id}.title`)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h2>{t("home2.nav.about")}</h2>
            <ul>
              <li>
                <a href={`${base}#about`}>{t("home2.nav.about")}</a>
              </li>
              <li>
                <a href={`${base}#now`}>{t("home2.nav.now")}</a>
              </li>
              <li>
                <a href={`${base}#contact`}>{t("home2.nav.contact")}</a>
              </li>
            </ul>
          </div>
        </div>
        <p className={styles.copyright}>
          © {year} {t("home2.footer")}
        </p>
      </footer>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className={styles.searchIcon} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className={`${styles.themeIcon} ${styles.moon}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className={`${styles.themeIcon} ${styles.sun}`} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </g>
    </svg>
  );
}

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className={styles.socialIcon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
      />
    </svg>
  );
}
