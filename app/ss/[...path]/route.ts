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
<script id="thymos-splat-lock-gate">
(() => {
  // SuperSplat requests pointer lock when walk mode is forced on load.
  // Gate it until the host page explicitly enables input.
  const embedded = window.parent !== window;
  if (!embedded) return;

  window.__thymosInputEnabled = false;

  const original = Element.prototype.requestPointerLock;
  Element.prototype.requestPointerLock = function (...args) {
    if (!window.__thymosInputEnabled) {
      return;
    }
    return original.apply(this, args);
  };

  const release = () => {
    if (window.__thymosInputEnabled) return;
    if (!document.pointerLockElement) return;
    try {
      document.exitPointerLock();
    } catch {}
  };

  document.addEventListener("pointerlockchange", release);
  setInterval(release, 200);
})();
</script>
<script id="thymos-splat-ready">
(() => {
  let sent = false;
  let sawLoadingUi = false;
  let firstFrameFired = false;

  const notify = () => {
    if (sent) return;
    sent = true;
    try {
      window.parent.postMessage({ type: "thymos-ready" }, window.location.origin);
    } catch {}
  };

  const loadingWrap = () => document.getElementById("loadingWrap");

  const sceneLoaded = () => {
    const wrap = loadingWrap();
    if (!wrap) return false;

    if (!wrap.classList.contains("hidden")) {
      sawLoadingUi = true;
      return false;
    }

    const text = (document.getElementById("loadingText")?.textContent ?? "").trim();
    if (/^\\d{1,3}\\s*%$/.test(text) && text !== "100%") {
      sawLoadingUi = true;
      return false;
    }

    // Ready only after the loader has dismissed, and we have a strong signal.
    return sawLoadingUi || firstFrameFired || text === "100%";
  };

  const maybeReady = () => {
    if (sent) return;
    if (!sceneLoaded()) return;
    notify();
  };

  const watchWrap = () => {
    const wrap = loadingWrap();
    if (!wrap) return;
    if (!wrap.classList.contains("hidden")) sawLoadingUi = true;
    const obs = new MutationObserver(() => {
      if (!wrap.classList.contains("hidden")) sawLoadingUi = true;
      else maybeReady();
    });
    obs.observe(wrap, { attributes: true, attributeFilter: ["class"] });
  };

  const prevFirstFrame = window.firstFrame;
  window.firstFrame = () => {
    firstFrameFired = true;
    try {
      if (typeof prevFirstFrame === "function") prevFirstFrame();
    } catch {}
    maybeReady();
  };

  const boot = () => {
    watchWrap();
    const find = setInterval(() => {
      if (loadingWrap()) {
        watchWrap();
        clearInterval(find);
      }
      maybeReady();
    }, 200);
    setTimeout(() => clearInterval(find), 120000);
    setTimeout(() => {
      if (sceneLoaded()) notify();
    }, 90000);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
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
  #joystickBase,
  #enterFullscreen,
  #exitFullscreen {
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
  let allowed = false;

  const forceWalk = () => {
    if (!allowed) return false;
    const fps = document.getElementById("fpsCamera");
    if (!fps || fps.classList.contains("hidden")) return false;
    if (!fps.classList.contains("active")) fps.click();
    return fps.classList.contains("active");
  };

  const boot = () => {
    window.addEventListener("message", (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type !== "thymos-input") return;
      allowed = !!event.data.enabled;
      if (allowed) forceWalk();
    });

    // Also allow walk once the official loader is gone (mode ready, no lock).
    const armWhenLoaded = () => {
      const wrap = document.getElementById("loadingWrap");
      if (wrap?.classList.contains("hidden")) {
        // Keep walk prepared without requiring host input yet — lock gate blocks pointer lock.
        const fps = document.getElementById("fpsCamera");
        if (fps && !fps.classList.contains("hidden") && !fps.classList.contains("active")) {
          fps.click();
        }
      }
    };

    const obs = new MutationObserver(armWhenLoaded);
    obs.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    setInterval(() => {
      armWhenLoaded();
      forceWalk();
    }, 400);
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
