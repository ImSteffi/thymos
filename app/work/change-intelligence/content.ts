// PREVIEW CONTENT — the numbers below are TARGETS, not measured results.
// Replace each value with the real measurement from the MVP before this page
// is ever enabled in production (see page.tsx and
// docs/case-study-change-intelligence.md).

export type Status = "ok" | "miss";

export type CaseStudy = {
  kicker: string;
  title: string;
  titleHighlight: string;
  sub: string;
  meta: string[];
  preview: string;
  report: {
    label: string;
    items: { q: string; a: string }[];
  };
  stats: { big: string; label: string }[];
  plan: {
    kicker: string;
    title: string;
    sub: string;
    legend: { moved: string; added: string; removed: string; appearance: string; missed: string };
    labels: {
      chair: string;
      box: string;
      lamp: string;
      poster: string;
      book: string;
      bed: string;
      desk: string;
      door: string;
      window: string;
    };
  };
  problem: { kicker: string; title: string; body: string };
  pipeline: {
    kicker: string;
    title: string;
    steps: { title: string; body: string; runs: string; own?: boolean }[];
  };
  test: {
    kicker: string;
    title: string;
    sub: string;
    scans: { id: string; title: string; body: string }[];
  };
  table: {
    kicker: string;
    title: string;
    head: [string, string, string, string, string];
    rows: { change: string; truth: string; said: string; error: string; status: Status }[];
    note: string;
  };
  kernel: {
    kicker: string;
    title: string;
    sub: string;
    before: { label: string; seconds: number };
    after: { label: string; seconds: number };
    speedup: string;
    check: string;
  };
  generated: { kicker: string; title: string; lines: string[] };
  limits: { title: string; items: string[] };
  next: { title: string; items: string[] };
  cta: { title: string; body: string; button: string };
};

const en: CaseStudy = {
  kicker: "Case study · Reality intelligence",
  title: "From two scans",
  titleHighlight: "to an answer",
  sub: "I scanned the same room twice with an iPhone, changed things in between, and built a GPU pipeline that tells you what changed, by how much, and what comes next.",
  meta: ["iPhone Pro LiDAR", "Gaussian Splatting", "Own CUDA kernel", "NVIDIA Blackwell", "LLM report"],
  preview: "Preview — target numbers, not published",
  report: {
    label: "Generated report · Scan A → Scan B",
    items: [
      { q: "What changed?", a: "A chair moved, a box was added, a floor lamp was removed and a poster went up on the wall." },
      { q: "How much?", a: "Chair moved 77 cm toward the window. New box ≈ 40 litres. Lamp footprint 0.09 m² now empty." },
      { q: "What next?", a: "No structural changes. The box blocks the radiator: move it at least 30 cm away." },
    ],
  },
  stats: [
    { big: "4 / 5", label: "real changes found" },
    { big: "0", label: "false alarms on the no-change rescan" },
    { big: "12×", label: "faster compare step with my CUDA kernel" },
    { big: "9 min", label: "from two scans to a report" },
  ],
  plan: {
    kicker: "The change map",
    title: "What the system saw",
    sub: "Top-down view of scan B compared with scan A.",
    legend: {
      moved: "Moved",
      added: "Added",
      removed: "Removed",
      appearance: "Appearance only",
      missed: "Missed",
    },
    labels: {
      chair: "Chair · 77 cm",
      box: "Box · 40 l",
      lamp: "Lamp removed",
      poster: "Poster",
      book: "Book (missed)",
      bed: "Bed",
      desk: "Desk",
      door: "Door",
      window: "Window",
    },
  },
  problem: {
    kicker: "The problem",
    title: "Scans get compared by eye",
    body: "A site manager flips between two 3D tours. A landlord holds move-in photos up against the room. Everyone has scans, nobody gets a number back, so nobody can act on them.",
  },
  pipeline: {
    kicker: "What I built",
    title: "Five steps, one GPU",
    steps: [
      { title: "Capture", body: "Photos, LiDAR depth and camera poses from an iPhone Pro.", runs: "iPhone" },
      { title: "Reconstruct", body: "Gaussian Splatting guided by depth, floaters removed.", runs: "PyTorch + gsplat" },
      { title: "Align", body: "Both scans in one coordinate frame, using fixed markers.", runs: "For NVIDIA Blackwell" },
      { title: "Compare", body: "Change map and a list of changed objects with sizes.", runs: "My CUDA kernel", own: true },
      { title: "Answer", body: "A plain-language report built only from the measurements.", runs: "LLM + my tools" },
    ],
  },
  test: {
    kicker: "How I tested it",
    title: "I knew the answers before the system did",
    sub: "Every change was measured with a tape measure first, so every result could be checked.",
    scans: [
      { id: "A", title: "Baseline", body: "The room as it normally is." },
      { id: "A2", title: "Nothing changed", body: "A second scan of the same room. The right answer is “no change”. Anything else is a false alarm." },
      { id: "B", title: "Controlled changes", body: "Six changes, from easy to hard, including two that should not count." },
    ],
  },
  table: {
    kicker: "Truth table",
    title: "Measured against reality",
    head: ["Change", "Truth", "System said", "Error", ""],
    rows: [
      { change: "Chair moved", truth: "80 cm", said: "77 cm", error: "3 cm", status: "ok" },
      { change: "Box added", truth: "36 l", said: "40 l", error: "11 %", status: "ok" },
      { change: "Floor lamp removed", truth: "removed", said: "removed", error: "–", status: "ok" },
      { change: "Book added", truth: "21×15×3 cm", said: "not detected", error: "–", status: "miss" },
      { change: "Poster on wall", truth: "appearance", said: "appearance", error: "–", status: "ok" },
      { change: "Lights changed", truth: "no change", said: "no change", error: "–", status: "ok" },
      { change: "Scan A vs A2", truth: "0 changes", said: "0 changes", error: "–", status: "ok" },
    ],
    note: "The book is the detection limit: objects thinner than about 5 cm are not picked up yet.",
  },
  kernel: {
    kicker: "The CUDA part",
    title: "One step, rewritten for the GPU",
    sub: "The compare step measures the distance between millions of Gaussians in scan B and scan A. I rewrote it as a custom CUDA kernel and checked it against the PyTorch version.",
    before: { label: "PyTorch", seconds: 18.4 },
    after: { label: "My CUDA kernel", seconds: 1.5 },
    speedup: "12× faster",
    check: "Same result: max difference 0.0002 m",
  },
  generated: {
    kicker: "The answer",
    title: "What the report said",
    lines: [
      "4 changes found between 12 Nov and 26 Nov.",
      "1. Chair moved 77 cm toward the window.",
      "2. New object near the radiator, about 40 litres (box).",
      "3. Floor lamp removed from the corner by the bed.",
      "4. New poster on the wall above the desk. Appearance only, no change in shape.",
      "No structural changes. Lighting differences ignored.",
      "Suggested next step: the new box is 12 cm from the radiator. Move it at least 30 cm away.",
    ],
  },
  limits: {
    title: "Limits",
    items: [
      "iPhone LiDAR reaches about 5 m, so this covers rooms, not whole sites.",
      "Alignment used fixed markers on the walls. Aligning without them is the next problem.",
      "Objects thinner than about 5 cm are missed.",
    ],
  },
  next: {
    title: "What's next",
    items: [
      "The same pipeline on PortalCam scans of a real renovation.",
      "The same pipeline on an EU AI Factory (LUMI, AMD GPUs), benchmarked against NVIDIA Blackwell.",
    ],
  },
  cta: {
    title: "Have two scans of the same place?",
    body: "I'll tell you what changed between them.",
    button: "Talk to me",
  },
};

const et: CaseStudy = {
  kicker: "Juhtumiuuring · Reality intelligence",
  title: "Kahest skännist",
  titleHighlight: "vastuseni",
  sub: "Skaneerisin sama tuba iPhone'iga kaks korda, muutsin vahepeal asju ja ehitasin GPU-töövoo, mis ütleb, mis muutus, kui palju ja mis on järgmine samm.",
  meta: ["iPhone Pro LiDAR", "Gaussian Splatting", "Oma CUDA-kernel", "NVIDIA Blackwell", "LLM-aruanne"],
  preview: "Eelvaade: sihtnumbrid, pole avaldatud",
  report: {
    label: "Loodud aruanne · Skänn A → Skänn B",
    items: [
      { q: "Mis muutus?", a: "Tool liikus, lisandus kast, põrandalamp eemaldati ja seinale tuli plakat." },
      { q: "Kui palju?", a: "Tool liikus 77 cm akna poole. Uus kast ≈ 40 liitrit. Lambi koht 0,09 m² on nüüd tühi." },
      { q: "Mis edasi?", a: "Konstruktsiooni muutusi pole. Kast on radiaatori ees: tõsta see vähemalt 30 cm kaugemale." },
    ],
  },
  stats: [
    { big: "4 / 5", label: "päris muutust leitud" },
    { big: "0", label: "valehäiret muutusteta korduskännis" },
    { big: "12×", label: "kiirem võrdlus minu CUDA-kerneliga" },
    { big: "9 min", label: "kahest skännist aruandeni" },
  ],
  plan: {
    kicker: "Muutuste kaart",
    title: "Mida süsteem nägi",
    sub: "Pealtvaade skännist B võrreldes skänniga A.",
    legend: {
      moved: "Liikus",
      added: "Lisandus",
      removed: "Eemaldati",
      appearance: "Ainult välimus",
      missed: "Jäi märkamata",
    },
    labels: {
      chair: "Tool · 77 cm",
      box: "Kast · 40 l",
      lamp: "Lamp eemaldatud",
      poster: "Plakat",
      book: "Raamat (märkamata)",
      bed: "Voodi",
      desk: "Laud",
      door: "Uks",
      window: "Aken",
    },
  },
  problem: {
    kicker: "Probleem",
    title: "Skänne võrreldakse silma järgi",
    body: "Objektijuht klõpsab kahe 3D-tuuri vahel. Üürileandja hoiab sissekolimise fotosid toa vastu. Skännid on kõigil olemas, aga keegi ei saa numbrit tagasi, nii et keegi ei saa nende põhjal tegutseda.",
  },
  pipeline: {
    kicker: "Mida ehitasin",
    title: "Viis sammu, üks GPU",
    steps: [
      { title: "Püüdmine", body: "Fotod, LiDAR-sügavus ja kaamera asukohad iPhone Pro'st.", runs: "iPhone" },
      { title: "Rekonstrueerimine", body: "Sügavusega juhitud Gaussian Splatting, hõljuvad osad eemaldatud.", runs: "PyTorch + gsplat" },
      { title: "Joondamine", body: "Mõlemad skännid samas koordinaatsüsteemis püsimarkerite abil.", runs: "NVIDIA Blackwelli jaoks" },
      { title: "Võrdlus", body: "Muutuste kaart ja muutunud objektide nimekiri koos mõõtudega.", runs: "Minu CUDA-kernel", own: true },
      { title: "Vastus", body: "Tavakeelne aruanne, mis põhineb ainult mõõtmistel.", runs: "LLM + minu tööriistad" },
    ],
  },
  test: {
    kicker: "Kuidas testisin",
    title: "Teadsin vastuseid enne süsteemi",
    sub: "Iga muudatus mõõdeti enne mõõdulindiga üle, nii et iga tulemust sai kontrollida.",
    scans: [
      { id: "A", title: "Algseis", body: "Tuba nagu tavaliselt." },
      { id: "A2", title: "Midagi ei muutunud", body: "Sama toa teine skänn. Õige vastus on „muutusi pole“. Kõik muu on valehäire." },
      { id: "B", title: "Kontrollitud muudatused", body: "Kuus muudatust lihtsast raskeni, sh kaks, mida ei tohi muutuseks lugeda." },
    ],
  },
  table: {
    kicker: "Tõetabel",
    title: "Mõõdetud reaalsuse vastu",
    head: ["Muudatus", "Tegelikkus", "Süsteem ütles", "Viga", ""],
    rows: [
      { change: "Tool liikus", truth: "80 cm", said: "77 cm", error: "3 cm", status: "ok" },
      { change: "Kast lisatud", truth: "36 l", said: "40 l", error: "11 %", status: "ok" },
      { change: "Põrandalamp eemaldatud", truth: "eemaldatud", said: "eemaldatud", error: "–", status: "ok" },
      { change: "Raamat lisatud", truth: "21×15×3 cm", said: "ei tuvastanud", error: "–", status: "miss" },
      { change: "Plakat seinal", truth: "välimus", said: "välimus", error: "–", status: "ok" },
      { change: "Valgus muutus", truth: "muutust pole", said: "muutust pole", error: "–", status: "ok" },
      { change: "Skänn A vs A2", truth: "0 muutust", said: "0 muutust", error: "–", status: "ok" },
    ],
    note: "Raamat on tuvastuspiir: alla umbes 5 cm paksuseid esemeid süsteem veel ei märka.",
  },
  kernel: {
    kicker: "CUDA osa",
    title: "Üks samm, ümber kirjutatud GPU jaoks",
    sub: "Võrdlussamm mõõdab kaugust miljonite Gaussi vahel skännides B ja A. Kirjutasin selle ümber oma CUDA-kerneliks ja kontrollisin PyTorchi versiooni vastu.",
    before: { label: "PyTorch", seconds: 18.4 },
    after: { label: "Minu CUDA-kernel", seconds: 1.5 },
    speedup: "12× kiirem",
    check: "Sama tulemus: suurim erinevus 0,0002 m",
  },
  generated: {
    kicker: "Vastus",
    title: "Mida aruanne ütles",
    lines: [
      "12. ja 26. novembri vahel leiti 4 muutust.",
      "1. Tool liikus 77 cm akna poole.",
      "2. Radiaatori juures uus objekt, umbes 40 liitrit (kast).",
      "3. Põrandalamp eemaldati voodi kõrvalt nurgast.",
      "4. Laua kohal seinal uus plakat. Ainult välimus, kuju ei muutunud.",
      "Konstruktsiooni muutusi pole. Valguse erinevusi ei arvestatud.",
      "Soovitus: uus kast on radiaatorist 12 cm kaugusel. Tõsta see vähemalt 30 cm kaugemale.",
    ],
  },
  limits: {
    title: "Piirangud",
    items: [
      "iPhone'i LiDAR ulatub umbes 5 m, nii et see katab tube, mitte terveid objekte.",
      "Joondamiseks kasutasin seintel püsimarkereid. Järgmine probleem on joondamine ilma nendeta.",
      "Alla umbes 5 cm paksused esemed jäävad märkamata.",
    ],
  },
  next: {
    title: "Mis edasi",
    items: [
      "Sama töövoog PortalCami skännidel päris remondist.",
      "Sama töövoog EL-i AI Factory's (LUMI, AMD GPU-d) võrdluses NVIDIA Blackwelliga.",
    ],
  },
  cta: {
    title: "On sul samast kohast kaks skänni?",
    body: "Ütlen sulle, mis nende vahel muutus.",
    button: "Räägime",
  },
};

export const CONTENT = { en, et } as const;
