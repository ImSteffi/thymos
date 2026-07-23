export const BUILD_SLUGS = [
  "digital-identity-systems",
  "next-generation-cloud-infrastructure",
  "automation",
  "mobile-desktop-applications",
  "websites",
  "custom-software",
] as const;

export type BuildSlug = (typeof BUILD_SLUGS)[number];

export function isBuildSlug(slug: string): slug is BuildSlug {
  return (BUILD_SLUGS as readonly string[]).includes(slug);
}
