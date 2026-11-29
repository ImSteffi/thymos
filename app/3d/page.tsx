import type { Metadata } from "next";

import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

import ThreeDView from "./ThreeDView";

const dict = dictionaries[DEFAULT_LOCALE];

export const metadata: Metadata = {
  title: `${dict.threeD.metaTitle} — ${dict.brand.name}`,
  description: dict.threeD.metaDescription,
};

export default function ThreeDPage() {
  return <ThreeDView />;
}
