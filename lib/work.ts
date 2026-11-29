// Projects shown as cards on the homepage; each one has its own page at /work/<id>.
// Card order: two columns filled top to bottom, the last card spans both.
export const WORK_IDS = [
  "tenzo",
  "platform",
  "district",
  "avatar",
  "drillin",
  "firesafety",
  "webexpert",
  "lawfirm",
  "earlier",
] as const;

export type WorkId = (typeof WORK_IDS)[number];

export function isWorkId(value: string): value is WorkId {
  return (WORK_IDS as readonly string[]).includes(value);
}

export const WORK_LINKS: Partial<Record<WorkId, string>> = {
  drillin: "https://drillintechnologies.com",
  tenzo: "https://tenzo.ee",
  platform: "https://app.tenzo.ee",
};

export const WORK_LOGOS: Partial<Record<WorkId, string>> = {
  webexpert: "/icons/web_expert.png",
  drillin: "/icons/drillin.png",
  avatar: "/icons/drillin.png",
  tenzo: "/icons/tenzo-icon.svg",
  platform: "/icons/tenzo-icon.svg",
};

// Pages made of titled parts; `points` is the number of pointN keys in a part.
export const WORK_PARTS: Partial<Record<WorkId, { id: string; points: number }[]>> = {
  webexpert: [
    { id: "saas", points: 0 },
    { id: "enterprise", points: 4 },
  ],
  earlier: [
    { id: "limegrow", points: 0 },
    { id: "newwebtec", points: 0 },
  ],
};
