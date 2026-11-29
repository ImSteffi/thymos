"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

import { useLocale } from "@/components/LocaleProvider";

import styles from "./index.module.scss";

export type Splat = {
  id: string;
  src: string;
  titleKey: string;
};

const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";
const DEADZONE = 0.08;
const MOVE_CEILING = 1;
const LOOK_CEILING = 5;

type Vector = { x: number; y: number };

function shapeStick(raw: Vector, ceiling: number): Vector {
  const length = Math.hypot(raw.x, raw.y);
  if (length < DEADZONE) return { x: 0, y: 0 };

  const travel = (length - DEADZONE) / (1 - DEADZONE);
  const scaled = Math.min(1, travel * 1.6) * ceiling;
  return { x: (raw.x / length) * scaled, y: (raw.y / length) * scaled };
}

export default function SplatStage({
  splat,
  eager = false,
  compact = false,
  onReadyChange,
  releaseAlign = "center",
}: {
  splat: Splat;
  eager?: boolean;
  compact?: boolean;
  onReadyChange?: (ready: boolean) => void;
  releaseAlign?: "left" | "right" | "center";
}) {
  const { t } = useLocale();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const move = useRef<Vector>({ x: 0, y: 0 });
  const look = useRef<Vector>({ x: 0, y: 0 });
  const onReadyChangeRef = useRef(onReadyChange);
  onReadyChangeRef.current = onReadyChange;

  const [isTouch, setIsTouch] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const isActiveRef = useRef(false);
  const ignoreLeaveUntil = useRef(0);

  useEffect(() => {
    const query = window.matchMedia(TOUCH_QUERY);
    const sync = () => setIsTouch(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setIsReady(false);
    setIsActive(false);
    setIsFull(false);
    isActiveRef.current = false;
  }, [splat.src]);

  useEffect(() => {
    onReadyChangeRef.current?.(isReady);
  }, [isReady]);

  useEffect(() => {
    return () => onReadyChangeRef.current?.(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;

    const stillLoading = () => {
      try {
        const doc = frameRef.current?.contentDocument;
        if (!doc?.body) return true;

        const wrap = doc.getElementById("loadingWrap");
        if (wrap && !wrap.classList.contains("hidden")) return true;

        const loadingText = doc.getElementById("loadingText")?.textContent ?? "";
        if (/\b\d{1,3}\s*%/.test(loadingText) && !/^100\s*%/.test(loadingText.trim())) {
          return true;
        }

        const text = doc.body.innerText ?? "";
        if (/\b\d{1,3}\s*%/.test(text) && !wrap?.classList.contains("hidden")) {
          return true;
        }

        return false;
      } catch {
        return true;
      }
    };

    const finishIfReady = () => {
      if (cancelled || stillLoading()) return false;
      setIsReady(true);
      return true;
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type !== "thymos-ready") return;
      if (finishIfReady()) return;

      window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (finishIfReady()) window.clearInterval(timer);
      }, 200);
    };

    window.addEventListener("message", onMessage);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  const sendInput = useCallback((enabled: boolean) => {
    try {
      const win = frameRef.current?.contentWindow as
        | (Window & { __thymosInputEnabled?: boolean })
        | null;
      // Sync flag immediately — postMessage arrives too late for pointer lock.
      if (win) win.__thymosInputEnabled = enabled;
    } catch {}
    frameRef.current?.contentWindow?.postMessage(
      { type: "thymos-input", enabled },
      window.location.origin,
    );
  }, []);

  const setDesktopActive = useCallback(
    (next: boolean) => {
      isActiveRef.current = next;
      setIsActive(next);
      if (!next) sendInput(false);
    },
    [sendInput],
  );

  const focusFrame = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    requestAnimationFrame(() => {
      frame.focus();
      try {
        frame.contentWindow?.focus();
      } catch {}
    });
  }, []);

  const lockPointer = useCallback(() => {
    try {
      const win = frameRef.current?.contentWindow as
        | (Window & { __thymosInputEnabled?: boolean })
        | null;
      const doc = frameRef.current?.contentDocument;
      const canvas = doc?.querySelector("canvas");
      if (!win || !doc || !canvas) return;
      win.__thymosInputEnabled = true;
      if (doc.pointerLockElement === canvas) return;
      const request = canvas.requestPointerLock as (
        options?: PointerLockOptions,
      ) => void;
      request.call(canvas);
    } catch {}
  }, []);

  useEffect(() => {
    sendInput(!isTouch && isActive);
  }, [isActive, isTouch, sendInput]);

  // Ensure iframe never keeps pointer lock before the user opts in.
  useEffect(() => {
    if (isActive) return;
    sendInput(false);
    try {
      frameRef.current?.contentDocument?.exitPointerLock?.();
    } catch {}
  }, [isReady, isActive, sendInput]);

  const activateDesktop = useCallback(() => {
    if (!isReady || isTouch || isActiveRef.current) return;
    ignoreLeaveUntil.current = performance.now() + 400;
    // Enable + lock in the same user-gesture turn, before React swaps the shield.
    sendInput(true);
    lockPointer();
    setDesktopActive(true);
    focusFrame();
  }, [focusFrame, isReady, isTouch, lockPointer, sendInput, setDesktopActive]);

  useEffect(() => {
    if (!isTouch || !isReady) return;

    let frame = 0;
    let lastSent = "";

    const pump = () => {
      const shapedMove = shapeStick(move.current, MOVE_CEILING);
      const shapedLook = shapeStick(look.current, LOOK_CEILING);
      const axes = [shapedMove.x, shapedMove.y, shapedLook.x, shapedLook.y];
      const signature = axes.join(",");

      if (signature !== lastSent) {
        lastSent = signature;
        frameRef.current?.contentWindow?.postMessage(
          { type: "thymos-axes", axes },
          window.location.origin,
        );
      }

      frame = window.requestAnimationFrame(pump);
    };

    frame = window.requestAnimationFrame(pump);
    return () => window.cancelAnimationFrame(frame);
  }, [isReady, isTouch]);

  useEffect(() => {
    if (!isFull) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isFull]);

  useEffect(() => {
    if (!isFull && !isActive) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (isActiveRef.current) setDesktopActive(false);
      else setIsFull(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive, isFull, setDesktopActive]);

  const cellClass = [
    styles.cell,
    compact && !isFull ? styles.cellCompact : "",
    isFull ? styles.cellFull : "",
  ]
    .filter(Boolean)
    .join(" ");

  const showControls = isReady;

  return (
    <div
      className={cellClass}
      onMouseLeave={() => {
        if (performance.now() < ignoreLeaveUntil.current) return;
        setDesktopActive(false);
      }}
    >
      <iframe
        ref={frameRef}
        id={`splat-${splat.id}`}
        className={styles.frame}
        title={t(splat.titleKey)}
        src={splat.src}
        allow="fullscreen; xr-spatial-tracking"
        loading={eager ? "eager" : "lazy"}
        tabIndex={-1}
      />

      {isTouch || !isActive ? (
        <button
          type="button"
          className={styles.shield}
          onPointerDown={(event) => {
            if (!showControls || isTouch || event.button !== 0) return;
            event.preventDefault();
            activateDesktop();
          }}
          onClick={() => {
            if (!showControls || isTouch) return;
            activateDesktop();
          }}
          tabIndex={isTouch || !showControls ? -1 : 0}
          aria-label={
            isTouch
              ? t(splat.titleKey)
              : showControls
                ? t("viewer.activate")
                : t(splat.titleKey)
          }
          aria-hidden={!showControls && !isTouch ? true : undefined}
        >
          {isTouch || !showControls ? null : (
            <span className={styles.shieldHint}>{t("viewer.activate")}</span>
          )}
        </button>
      ) : (
        <>
          <div
            className={styles.capture}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              event.preventDefault();
              focusFrame();
              lockPointer();
            }}
            aria-hidden="true"
          />
          <span
            className={[
              styles.releaseHint,
              releaseAlign === "left" ? styles.releaseHintLeft : "",
              releaseAlign === "right" ? styles.releaseHintRight : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {t("viewer.release")}
          </span>
        </>
      )}

      {showControls && isTouch ? (
        <>
          <Stick
            label={t("viewer.padMove")}
            vector={move}
            className={styles.padMove}
          />
          <Stick
            label={t("viewer.padLook")}
            vector={look}
            className={styles.padLook}
          />
        </>
      ) : null}

      {showControls ? (
        <button
          type="button"
          className={styles.fullscreen}
          onClick={() => setIsFull((value) => !value)}
          aria-pressed={isFull}
        >
          {isFull ? t("viewer.fullscreenExit") : t("viewer.fullscreenEnter")}
        </button>
      ) : null}
    </div>
  );
}

function Stick({
  label,
  vector,
  className,
}: {
  label: string;
  vector: RefObject<Vector>;
  className?: string;
}) {
  const baseRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLSpanElement>(null);
  const pointerId = useRef<number | null>(null);

  const write = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const base = baseRef.current;
      const knob = knobRef.current;
      if (!base || !knob) return;

      const rect = base.getBoundingClientRect();
      const radius = rect.width / 2 - knob.offsetWidth / 2;
      const dx = (event.clientX - (rect.left + rect.width / 2)) / radius;
      const dy = (event.clientY - (rect.top + rect.height / 2)) / radius;
      const length = Math.hypot(dx, dy);
      const clamped =
        length > 1 ? { x: dx / length, y: dy / length } : { x: dx, y: dy };

      vector.current.x = clamped.x;
      vector.current.y = clamped.y;
      knob.style.transform = `translate(calc(-50% + ${clamped.x * radius}px), calc(-50% + ${clamped.y * radius}px))`;
    },
    [vector],
  );

  const release = useCallback(() => {
    pointerId.current = null;
    vector.current.x = 0;
    vector.current.y = 0;
    if (knobRef.current) {
      knobRef.current.style.transform = "translate(-50%, -50%)";
    }
  }, [vector]);

  return (
    <div className={`${styles.pad} ${className ?? ""}`}>
      <span className={styles.padLabel}>{label}</span>
      <div
        ref={baseRef}
        className={styles.padBase}
        onPointerDown={(event) => {
          if (pointerId.current !== null) return;
          pointerId.current = event.pointerId;
          event.currentTarget.setPointerCapture(event.pointerId);
          write(event);
        }}
        onPointerMove={(event) => {
          if (event.pointerId !== pointerId.current) return;
          write(event);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        <span ref={knobRef} className={styles.padKnob} />
      </div>
    </div>
  );
}
