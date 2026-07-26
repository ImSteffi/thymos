import type { NextRequest } from "next/server";

const UPSTREAM = "https://superspl.at";

const EARLY = `
<script id="thymos-splat-mute">
(() => {
  const silent = () => {};
  console.log = silent;
  console.info = silent;
  console.debug = silent;
  console.warn = silent;
})();
</script>
<script id="thymos-splat-ready">
(() => {
  let sent = false;
  let lastResourceAt = 0;
  let inflight = 0;

  const notify = () => {
    if (sent) return;
    sent = true;
    try {
      window.parent.postMessage({ type: "thymos-ready" }, window.location.origin);
    } catch {}
  };

  const canvasReady = () => {
    const canvas = document.querySelector("canvas");
    return (
      canvas instanceof HTMLCanvasElement &&
      canvas.width > 2 &&
      canvas.height > 2
    );
  };

  const progressInDom = () => {
    const root = document.body;
    if (!root) return false;
    return /\\b\\d{1,3}\\s*%/.test(root.innerText || "");
  };

  const maybeReady = () => {
    if (sent) return;
    if (!canvasReady()) return;
    if (progressInDom()) return;
    if (inflight > 0) return;
    if (!lastResourceAt) return;
    if (performance.now() - lastResourceAt < 1000) return;
    notify();
  };

  const markResource = () => {
    lastResourceAt = performance.now();
  };

  const trackPromise = (promise) => {
    inflight += 1;
    markResource();
    const done = () => {
      inflight = Math.max(0, inflight - 1);
      markResource();
      maybeReady();
    };
    promise.then(done, done);
    return promise;
  };

  const originalFetch = window.fetch.bind(window);
  window.fetch = (input, init) => trackPromise(originalFetch(input, init));

  const XO = XMLHttpRequest.prototype.open;
  const XS = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (...args) {
    this.addEventListener("loadend", () => {
      markResource();
      maybeReady();
    });
    return XO.apply(this, args);
  };
  XMLHttpRequest.prototype.send = function (...args) {
    inflight += 1;
    markResource();
    this.addEventListener(
      "loadend",
      () => {
        inflight = Math.max(0, inflight - 1);
        markResource();
        maybeReady();
      },
      { once: true },
    );
    return XS.apply(this, args);
  };

  try {
    const po = new PerformanceObserver((list) => {
      if (list.getEntries().length) {
        markResource();
        maybeReady();
      }
    });
    po.observe({ type: "resource", buffered: true });
  } catch {}

  setInterval(maybeReady, 250);
  setTimeout(notify, 90000);
})();
</script>
`;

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

  if (/<head[^>]*>/i.test(next)) {
    next = next.replace(/<head([^>]*)>/i, `<head$1>${EARLY}`);
  } else {
    next = `${EARLY}${next}`;
  }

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
    (path.length === 1 || (path.length === 2 && path[1] === ""));

  const headers = new Headers();
  if (contentType) headers.set("content-type", contentType);

  if (isViewerHtml) {
    headers.set("cache-control", "no-store");
    const html = injectViewerHtml(await upstream.text());
    headers.set("content-type", "text/html; charset=utf-8");
    return new Response(html, { status: upstream.status, headers });
  }

  headers.set("cache-control", "public, max-age=60");
  return new Response(upstream.body, { status: upstream.status, headers });
}

type RouteContext = { params: Promise<{ path?: string[] }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { path = [] } = await context.params;
  return proxy(request, path);
}
