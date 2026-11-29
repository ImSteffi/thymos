import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";
import { isWorkId, WORK_IDS } from "@/lib/work";

import WorkView from "./WorkView";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return WORK_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const dict = dictionaries[DEFAULT_LOCALE];
  if (!isWorkId(id)) return { title: dict.brand.name };
  return {
    title: `${dict.work[id].title} — ${dict.brand.name}`,
    description: dict.work[id].line,
  };
}

export default async function WorkPage({ params }: Props) {
  const { id } = await params;
  if (!isWorkId(id)) notFound();
  return <WorkView id={id} />;
}
