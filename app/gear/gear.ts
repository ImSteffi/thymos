// Gear article pages at /gear/<id>, linked from the Gear cards on /new. Each page is a plain list.
// Names are tool and skill names, not translated; each item's line is at gearPage.<page>.items.<key>,
// a group heading at gearPage.<page>.groups.<group> (its credit line at .notes.<group>) and a real
// result at gearPage.<page>.results.<key>.

export const GEAR_PAGES = ["workstation", "factory", "skills", "evals"] as const;
export type GearPageId = (typeof GEAR_PAGES)[number];

export const isGearPage = (id: string): id is GearPageId => (GEAR_PAGES as readonly string[]).includes(id);

type GearEntry = { key: string; name: string; result?: true };
type GearGroup = { group?: string; note?: true; items: GearEntry[] };

export const GEAR_LISTS: Record<GearPageId, GearGroup[]> = {
  // Now: what Steven owns and runs today. Coming: planned purchases, not owned yet.
  workstation: [
    {
      group: "now",
      items: [
        { key: "rtx5090", name: "NVIDIA RTX 5090 workstation" },
        { key: "local3dgs", name: "Local3DGS" },
        { key: "trellis", name: "TRELLIS" },
        { key: "lhm", name: "LHM++" },
      ],
    },
    {
      group: "coming",
      note: true,
      items: [
        { key: "portalcam", name: "PortalCam LiDAR scanner" },
        { key: "insta360", name: "Insta360 X6" },
        { key: "drone", name: "DJI drone" },
        { key: "glasses", name: "Meta smart glasses" },
      ],
    },
  ],
  factory: [
    {
      items: [
        { key: "software", name: "Software factory (/factory)" },
        { key: "experiment", name: "Experiment factory (katsevabrik, /katse)" },
        { key: "floorplan", name: "Floor plan to 3D tour (sc-master)" },
        { key: "problem", name: "Problem pipeline (/problem-solve)" },
      ],
    },
  ],
  skills: [
    {
      group: "interiors",
      items: [
        { key: "floorplanSc", name: "floorplan-sc" },
        { key: "scMaster", name: "sc-master" },
        { key: "interiorDesign", name: "interior-design" },
        { key: "designTo3d", name: "design-to-3d" },
        { key: "assetRealism", name: "asset-realism" },
        { key: "hfRealismLoop", name: "hf-realism-loop" },
        { key: "photorealCheck", name: "photoreal-check" },
        { key: "videoToRealitykit", name: "video-to-realitykit" },
      ],
    },
    {
      group: "factories",
      items: [
        { key: "katse", name: "katse" },
        { key: "katsevabrik", name: "katsevabrik" },
        { key: "problemSolve", name: "problem-solve" },
      ],
    },
    {
      group: "engineering",
      items: [
        { key: "parallel", name: "parallel" },
        { key: "sein", name: "sein" },
      ],
    },
    {
      group: "personal",
      items: [
        { key: "tuum", name: "tuum" },
        { key: "update", name: "update" },
      ],
    },
    {
      group: "adapted",
      note: true,
      items: [
        { key: "factory", name: "factory" },
        { key: "factorySetup", name: "factory-setup" },
      ],
    },
  ],
  evals: [
    {
      items: [
        { key: "photoreal", name: "Photoreal check", result: true },
        { key: "scqa", name: "SC-QA (Atlas)", result: true },
        { key: "baseline", name: "Experiment decision vs baseline", result: true },
        { key: "review", name: "Factory review lenses", result: true },
      ],
    },
  ],
};
