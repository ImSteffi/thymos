import type { Metadata } from "next";
import { Manrope, Nunito } from "next/font/google";

import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

import LocusView from "./LocusView";
import styles from "./locus.module.scss";

const display = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--locus-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--locus-body",
  display: "swap",
});

const locusMeta = dictionaries[DEFAULT_LOCALE].locus;

export const metadata: Metadata = {
  title: locusMeta.metaTitle,
  description: locusMeta.metaDescription,
};

/**
 * THESIS: Photos cannot carry a home; two live scans do, side by side.
 * OWN-WORLD: Mist ground, rounded panels, one petrol accent; Nunito + Manrope.
 * STORY: Read the promise, walk both rooms with the sticks, then request a scan.
 * FIRST VIEWPORT: Wordmark rail, headline over the scans, sticks on each frame.
 * FORM: Soft panels (Taste dials 6/4/3); route /locus, reachable by URL only.
 */
export default function LocusPage() {
  return (
    <div className={`${styles.root} ${display.variable} ${body.variable}`}>
      <LocusView />
    </div>
  );
}
