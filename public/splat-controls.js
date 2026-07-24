(() => {
  const TOUCH_UI = window.matchMedia("(hover: none) and (pointer: coarse)");
  const DEADZONE = 0.12;
  const BUTTON_COUNT = 12;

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

  const applyDeadzone = (value) => {
    const mag = Math.abs(value);
    if (mag < DEADZONE) return 0;
    const signed = value < 0 ? -1 : 1;
    return signed * ((mag - DEADZONE) / (1 - DEADZONE));
  };

  const clampStick = (x, y) => {
    const len = Math.hypot(x, y);
    if (len <= 1) return { x, y };
    return { x: x / len, y: y / len };
  };

  function mountPads() {
    if (document.getElementById("thymos-pads")) return;

    const root = document.createElement("div");
    root.id = "thymos-pads";
    root.innerHTML = `
      <div class="thymos-pad thymos-pad--move" data-stick="move">
        <span class="thymos-pad__label">MOVE</span>
        <div class="thymos-pad__base" data-base>
          <div class="thymos-pad__stick" data-knob></div>
        </div>
      </div>
    `;
    document.body.appendChild(root);
    bindMovePad(root.querySelector("[data-stick=move]"));
  }

  function bindMovePad(pad) {
    const base = pad?.querySelector("[data-base]");
    const knob = pad?.querySelector("[data-knob]");
    if (!base || !knob) return;

    let pointerId = null;

    const setMove = (nx, ny) => {
      axes[0] = applyDeadzone(nx);
      axes[1] = applyDeadzone(ny);
    };

    const reset = () => {
      pointerId = null;
      knob.style.transform = "translate(-50%, -50%)";
      setMove(0, 0);
    };

    const updateFromEvent = (event) => {
      const rect = base.getBoundingClientRect();
      const radius = rect.width * 0.5 - knob.offsetWidth * 0.5;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = event.clientX - cx;
      let dy = event.clientY - cy;
      const clamped = clampStick(dx / radius, dy / radius);
      dx = clamped.x * radius;
      dy = clamped.y * radius;
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      setMove(clamped.x, clamped.y);
    };

    base.addEventListener(
      "pointerdown",
      (event) => {
        if (!TOUCH_UI.matches) return;
        if (pointerId !== null) return;
        event.preventDefault();
        event.stopPropagation();
        pointerId = event.pointerId;
        base.setPointerCapture(event.pointerId);
        updateFromEvent(event);
      },
      { passive: false },
    );

    base.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerId !== pointerId) return;
        event.preventDefault();
        event.stopPropagation();
        updateFromEvent(event);
      },
      { passive: false },
    );

    const end = (event) => {
      if (event.pointerId !== pointerId) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        base.releasePointerCapture(event.pointerId);
      } catch {
        // already released
      }
      reset();
    };

    base.addEventListener("pointerup", end, { passive: false });
    base.addEventListener("pointercancel", end, { passive: false });
    base.addEventListener("lostpointercapture", () => {
      if (pointerId !== null) reset();
    });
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

  function syncTouchMode() {
    const isTouch = TOUCH_UI.matches;
    document.documentElement.classList.toggle("thymos-touch", isTouch);

    if (!isTouch) {
      axes[0] = axes[1] = axes[2] = axes[3] = 0;
      document.getElementById("thymos-pads")?.remove();
      return;
    }

    mountPads();
    enableGamingControls();

    let n = 0;
    const tick = setInterval(() => {
      enableGamingControls();
      if (++n > 40) clearInterval(tick);
    }, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncTouchMode);
  } else {
    syncTouchMode();
  }

  TOUCH_UI.addEventListener("change", syncTouchMode);
})();
