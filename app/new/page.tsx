import type { Metadata } from "next";

import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

import NewHome from "./NewHome";

const dict = dictionaries[DEFAULT_LOCALE];

// Design test of the next Thymos homepage. Kept out of search until it replaces "/".
export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  robots: { index: false, follow: false },
};

export default function NewPage() {
  return <NewHome />;
}
