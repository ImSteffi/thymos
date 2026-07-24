import type { NextRequest } from "next/server";

const UPSTREAM = "https://superspl.at";

const INJECT = `
<style id="thymos-splat-chrome">
  #viewerBranding,
  #viewerTitle,
  #timelineContainer,
  #play,
  #pause,
  #orbitCamera,
  #flyCamera,
  #fpsCamera,
  #arMode,
  #vrMode,
  #showCollision,
  #info,
  #settings,
  #walkHint,
  #settingsPanel,
  #infoPanel,
  #annotationNav,
  #tooltip,
  #joystickBase {
    display: none !important;
  }

  #buttonsContainer > .buttonGroup:has(#play),
  #buttonsContainer > .buttonGroup:has(#orbitCamera) {
    display: none !important;
  }
</style>
<link rel="stylesheet" href="/splat-controls.css" />
<script id="thymos-splat-walk">
(() => {
  const tryWalk = () => {
    const btn = document.getElementById("fpsCamera");
    if (!btn || btn.classList.contains("hidden")) return false;
    if (!btn.classList.contains("active")) btn.click();
    return btn.classList.contains("active");
  };

  const boot = () => {
    if (tryWalk()) return;
    const obs = new MutationObserver(() => {
      if (tryWalk()) obs.disconnect();
    });
    obs.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    let n = 0;
    const tick = setInterval(() => {
      if (tryWalk() || ++n > 120) clearInterval(tick);
    }, 250);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
</script>
<script src="/splat-controls.js"></script>
`;

function injectViewerHtml(html: string): string {
  let next = html.replace(
    /<base\s+href=["']\/s\/["']\s*\/?>/i,
    '<base href="/ss/s/">',
  );

  if (next.includes("</head>")) {
    next = next.replace("</head>", `${INJECT}</head>`);
  } else {
    next = `${INJECT}${next}`;
  }

  return next;
}

async function proxy(request: NextRequest, path: string[]) {
  const incoming = new URL(request.url);
  const targetPath = path.length ? path.join("/") : "";
  const target = new URL(`${UPSTREAM}/${targetPath}`);
  target.search = incoming.search;

  const upstream = await fetch(target.toString(), {
    headers: {
      accept: request.headers.get("accept") || "*/*",
      "user-agent": request.headers.get("user-agent") || "thymos-splat-proxy",
    },
    redirect: "follow",
  });

  const contentType = upstream.headers.get("content-type") || "";
  const isViewerHtml =
    contentType.includes("text/html") &&
    path[0] === "s" &&
    path.length === 1;

  const headers = new Headers();
  if (contentType) headers.set("content-type", contentType);
  headers.set("cache-control", "public, max-age=60");

  if (isViewerHtml) {
    const html = injectViewerHtml(await upstream.text());
    headers.set("content-type", "text/html; charset=utf-8");
    return new Response(html, { status: upstream.status, headers });
  }

  return new Response(upstream.body, { status: upstream.status, headers });
}

type RouteContext = { params: Promise<{ path?: string[] }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { path = [] } = await context.params;
  return proxy(request, path);
}
