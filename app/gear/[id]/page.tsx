import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

import { GEAR_PAGES, isGearPage } from "../gear";
import GearArticle from "./GearArticle";

type Props = {
  params: Promise<{ id: string }>;
};

const dict = dictionaries[DEFAULT_LOCALE];

export function generateStaticParams() {
  return GEAR_PAGES.map((id) => ({ id }));
}

// Linked only from /new, so kept out of search like it.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isGearPage(id)) return { title: dict.brand.name };
  return {
    title: `${dict.home2.paper.gear.items[id].title} — ${dict.brand.name}`,
    description: dict.gearPage[id].intro,
    robots: { index: false, follow: false },
  };
}

export default async function GearPage({ params }: Props) {
  const { id } = await params;
  if (id === "rtx") permanentRedirect("/gear/workstation"); // the old RTX 5090 page
  if (!isGearPage(id)) notFound();
  return <GearArticle id={id} />;
}
