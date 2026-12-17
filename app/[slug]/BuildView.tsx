"use client";

import { useLocale } from "@/components/LocaleProvider";
import { isBuildSlug } from "@/lib/builds";

import styles from "./page.module.scss";

export default function BuildView({ slug }: { slug: string }) {
  const { t } = useLocale();

  if (!isBuildSlug(slug)) {
    return null;
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{t(`builds.${slug}`)}</h1>
    </main>
  );
}
