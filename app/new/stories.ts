// Thymos as a publication: every offer and project is a story. All texts are locale keys.
// Shared by the /new front page and the article pages.
// Categories follow docs/market-positioning-2026-12.md; titles are the projects' plain names.

export type Cat = "property" | "offplan" | "capture" | "humans" | "inspection" | "outbound" | "software";

export type Story = {
  href: string;
  cat: Cat; // buyer-facing category, shown as the uppercase label
  label?: string; // locale key shown instead of the category label
  image?: string;
  fit?: "contain";
  logos?: string[];
  mark?: "glasses";
  tile?: { big: string; small: string }; // typographic tile when there is no real image
  date?: string[]; // locale keys, only where the project date is known
};

export const SINCE = "home2.now.since";

// In the doc's order. Each story's title and dek live at home2.paper.story.<id>.
export const STORIES = {
  tenzo: {
    href: "/work/tenzo",
    cat: "property",
    label: "home2.paper.label.threeD",
    logos: ["/new/tenzo-icon.svg"], // Tenzo's own favicon from tenzo.ee
    date: [SINCE, "home2.now.items.thymos.since"],
  },
  platform: {
    href: "/work/platform",
    cat: "property",
    image: "/work/fred/floorplan.svg",
    fit: "contain",
  },
  district: {
    href: "/work/district",
    cat: "offplan",
    tile: { big: "home2.stats.s3.big", small: "home2.paper.tile.buildings" },
  },
  photos: {
    href: "/3d",
    cat: "property",
    image: "/work/fred/photo-0.webp",
  },
  reality: {
    href: "/3d",
    cat: "capture",
    label: "home2.paper.label.threeD",
    image: "/new/scan-doorway.webp",
  },
  capture: {
    href: "/3d",
    cat: "capture",
    image: "/new/scan-doorway.webp",
  },
  local3dgs: {
    href: "/3d#process",
    cat: "capture",
    image: "/new/scan-points.webp",
    date: [SINCE, "home2.now.items.local3dgs.since"],
  },
  avatar: {
    href: "/work/avatar",
    cat: "humans",
    label: "home2.paper.credit.drillin",
    image: "/work/avatar/skin-dancing.jpg",
    date: [SINCE, "home2.now.items.drillin.since"],
  },
  drillin: {
    href: "/work/drillin",
    cat: "outbound",
    label: "home2.paper.label.ai",
    logos: ["/icons/drillin.png"],
    date: ["home2.paper.date.drillin"],
  },
  firesafety: {
    href: "/work/firesafety",
    cat: "inspection",
    label: "home2.paper.label.software",
    mark: "glasses",
  },
  lawfirm: {
    href: "/work/lawfirm",
    cat: "software",
    image: "/work/backup-app-illustration.svg",
    fit: "contain",
  },
  webexpert: {
    href: "/work/webexpert",
    cat: "software",
    logos: ["/icons/web_expert.png"],
    date: [SINCE, "home2.now.items.webexpert.since"],
  },
  earlier: {
    href: "/work/earlier",
    cat: "software",
    logos: ["/icons/limegrow.png", "/icons/new_web_tec.png"],
    date: ["home2.paper.date.earlier"],
  },
} satisfies Record<string, Story>;

export type StoryId = keyof typeof STORIES;

export const storyTitle = (id: StoryId) => `home2.paper.story.${id}.title`;
export const storyDek = (id: StoryId) => `home2.paper.story.${id}.dek`;

// The three core services. Each has a row in the Services section on /new at #services-<id>,
// linking to its best page.
export type ServiceId = "splats" | "automation" | "software";

export const SERVICES: ServiceId[] = ["splats", "automation", "software"];

export const SERVICE_LINKS: Record<ServiceId, string> = {
  splats: "/3d",
  automation: "/work/firesafety",
  software: "/work/platform",
};

export const serviceHref = (base: string, id: ServiceId) => `${base}#services-${id}`;
export const serviceTitle = (id: ServiceId) => `home2.paper.services.items.${id}.title`;

export const LINKEDIN_URL = "https://www.linkedin.com/in/steven-kristjan-rekand";

export type T = (key: string) => string;

export const join = (t: T, keys: string[]) => keys.map((key) => t(key)).join(" ");
