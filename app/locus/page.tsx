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

export default function LocusPage() {
  return (
    <div className={`${styles.root} ${display.variable} ${body.variable}`}>
      <LocusView />
    </div>
  );
}
