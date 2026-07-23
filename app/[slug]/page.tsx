import { notFound } from "next/navigation";

import { BUILD_SLUGS, isBuildSlug } from "@/lib/builds";
import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

import BuildView from "./BuildView";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BUILD_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const brand = dictionaries[DEFAULT_LOCALE].brand.name;
  if (!isBuildSlug(slug)) return { title: brand };
  return {
    title: `${dictionaries[DEFAULT_LOCALE].builds[slug]} — ${brand}`,
  };
}

export default async function BuildPage({ params }: Props) {
  const { slug } = await params;
  if (!isBuildSlug(slug)) notFound();

  return <BuildView slug={slug} />;
}
