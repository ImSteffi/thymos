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

  /**
   * Direct input starts refused so the host page can always be scrolled over
   * the viewer. The host unblocks it once a visitor activates the frame.
   */
  let blocked = EMBEDDED;

  function blockDirectInput() {
    const swallow = (event) => {
      if (!blocked) return;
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
    } catch {
      // ignore quota / private mode
    }

    const check = document.getElementById("gamingControlsCheck");
    if (check instanceof HTMLInputElement && !check.checked) {
      check.click();
    }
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
        blocked = !data.enabled;
        if (blocked) axes[0] = axes[1] = axes[2] = axes[3] = 0;
      }
    });
  }

  function boot() {
    listenToHost();
    if (EMBEDDED) blockDirectInput();
    enableGamingControls();

    let n = 0;
    const tick = setInterval(() => {
      enableGamingControls();
      if (++n > 40) clearInterval(tick);
    }, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
