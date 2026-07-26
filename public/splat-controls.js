(() => {
  const BUTTON_COUNT = 12;
  const EMBEDDED = window.parent !== window;

  const axes = [0, 0, 0, 0];
  const buttons = Array.from({ length: BUTTON_COUNT }, () => ({
    pressed: false,
    touched: false,
    value: 0,
  }));

  const virtualPad = {
    id: "Thymos Virtual Controller (Standard)",
    index: 0,
    connected: true,
    mapping: "standard",
    axes,
    buttons,
    timestamp: performance.now(),
    hapticActuators: [],
    vibrationActuator: null,
  };

  const nativeGetGamepads = navigator.getGamepads.bind(navigator);
  navigator.getGamepads = () => {
    const real = nativeGetGamepads();
    const list = [];
    for (let i = 0; i < real.length; i += 1) {
      if (real[i]) list.push(real[i]);
    }
    virtualPad.timestamp = performance.now();
    list.push(virtualPad);
    return list;
  };

  // When embedded: block scene picks. Host-enabled input = keyboard + look only.
  // Viewer chrome clicks must still work so we can force walk mode.
  let inputEnabled = !EMBEDDED;

  const ALLOW_WHEN_ENABLED = new Set([
    "keydown",
    "pointermove",
    "mousemove",
    "wheel",
  ]);

  const ALWAYS_BLOCK = new Set(["click", "dblclick", "contextmenu"]);

  function setInputEnabled(next) {
    inputEnabled = next;
    try {
      window.__thymosInputEnabled = next;
    } catch {}
  }

  function isInputEnabled() {
    try {
      if (typeof window.__thymosInputEnabled === "boolean") {
        return window.__thymosInputEnabled;
      }
    } catch {}
    return inputEnabled;
  }

  function releasePointerLock() {
    if (document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {}
    }
  }

  function isViewerChrome(target) {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest(
        [
          "#fpsCamera",
          "#flyCamera",
          "#orbitCamera",
          "#gamingControlsCheck",
          "#settingsPanel",
          "#buttonsContainer",
          "label[for='gamingControlsCheck']",
        ].join(","),
      ),
    );
  }

  function blockDirectInput() {
    const swallow = (event) => {
      if (!EMBEDDED) return;
      if (isViewerChrome(event.target)) return;

      if (ALWAYS_BLOCK.has(event.type)) {
        event.stopPropagation();
        if (event.cancelable) event.preventDefault();
        return;
      }

      // Read the live host flag so look works in the same click as activate.
      if (isInputEnabled() && ALLOW_WHEN_ENABLED.has(event.type)) {
        return;
      }

      event.stopPropagation();
      if (event.type === "wheel" && event.cancelable) event.preventDefault();
    };

    for (const type of [
      "pointerdown",
      "pointermove",
      "pointerup",
      "mousedown",
      "mousemove",
      "mouseup",
      "touchstart",
      "touchmove",
      "touchend",
      "wheel",
      "contextmenu",
      "dblclick",
      "click",
      "keydown",
    ]) {
      window.addEventListener(type, swallow, {
        capture: true,
        passive: type !== "wheel",
      });
    }
  }

  function enableGamingControls() {
    try {
      localStorage.setItem("gamingControls", "true");
    } catch {}

    const check = document.getElementById("gamingControlsCheck");
    if (check instanceof HTMLInputElement && !check.checked) {
      check.click();
    }
  }

  function forceWalkMode() {
    // Don't flip into walk (and its Esc hint) while the official loader is visible.
    const wrap = document.getElementById("loadingWrap");
    if (wrap && !wrap.classList.contains("hidden")) return;

    const fps = document.getElementById("fpsCamera");
    if (!fps || fps.classList.contains("hidden")) return;
    if (!fps.classList.contains("active")) fps.click();
    if (!isInputEnabled()) releasePointerLock();
  }

  function listenToHost() {
    window.addEventListener("message", (event) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data) return;

      if (data.type === "thymos-axes" && Array.isArray(data.axes)) {
        for (let i = 0; i < 4; i += 1) {
          const value = Number(data.axes[i]);
          axes[i] = Number.isFinite(value) ? value : 0;
        }
        return;
      }

      if (data.type === "thymos-input") {
        setInputEnabled(!!data.enabled);
        if (!isInputEnabled()) {
          axes[0] = axes[1] = axes[2] = axes[3] = 0;
          releasePointerLock();
        } else {
          forceWalkMode();
        }
      }
    });
  }

  function boot() {
    setInputEnabled(!EMBEDDED);
    listenToHost();
    if (EMBEDDED) {
      blockDirectInput();
      releasePointerLock();
    }
    enableGamingControls();
    forceWalkMode();

    const obs = new MutationObserver(() => {
      enableGamingControls();
      forceWalkMode();
      if (EMBEDDED && !isInputEnabled()) releasePointerLock();
    });
    obs.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class", "checked"],
    });

    let n = 0;
    const tick = setInterval(() => {
      enableGamingControls();
      forceWalkMode();
      if (EMBEDDED && !isInputEnabled()) releasePointerLock();
      if (++n > 80) clearInterval(tick);
    }, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
