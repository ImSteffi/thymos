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
/**
 * Sticks reach their ceiling early so both feel immediate. Look runs past 1
 * because the viewer treats the right stick as a slow trim otherwise.
 */
const MOVE_CEILING = 1;
const LOOK_CEILING = 4;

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
}: {
  splat: Splat;
  eager?: boolean;
}) {
  const { t } = useLocale();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const move = useRef<Vector>({ x: 0, y: 0 });
  const look = useRef<Vector>({ x: 0, y: 0 });

  const [isTouch, setIsTouch] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(TOUCH_QUERY);
    const sync = () => setIsTouch(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const sendInput = useCallback((enabled: boolean) => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "thymos-input", enabled },
      window.location.origin,
    );
  }, []);

  /** Touch drives the viewer through the sticks; a pointer drives it directly. */
  useEffect(() => {
    sendInput(!isTouch && isActive);
  }, [isActive, isTouch, sendInput]);

  useEffect(() => {
    if (!isTouch) return;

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
  }, [isTouch]);

  /** Fullscreen stays inside the browser viewport, which iOS also allows. */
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
      if (isActive) setIsActive(false);
      else setIsFull(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive, isFull]);

  const cellClass = [styles.cell, isFull ? styles.cellFull : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cellClass} onMouseLeave={() => setIsActive(false)}>
      <iframe
        ref={frameRef}
        id={`splat-${splat.id}`}
        className={styles.frame}
        title={t(splat.titleKey)}
        src={splat.src}
        allow="fullscreen; xr-spatial-tracking"
        loading={eager ? "eager" : "lazy"}
      />

      {/*
        Shield: pointer input never reaches the viewer while it is up, so touch
        and wheel keep scrolling the page.
      */}
      {isTouch || !isActive ? (
        <button
          type="button"
          className={styles.shield}
          onClick={() => {
            if (!isTouch) setIsActive(true);
          }}
          tabIndex={isTouch ? -1 : 0}
          aria-label={isTouch ? t(splat.titleKey) : t("viewer.activate")}
        >
          {isTouch ? null : (
            <span className={styles.shieldHint}>{t("viewer.activate")}</span>
          )}
        </button>
      ) : (
        <span className={styles.releaseHint}>{t("viewer.release")}</span>
      )}

      {isTouch ? (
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

      <button
        type="button"
        className={styles.fullscreen}
        onClick={() => setIsFull((value) => !value)}
        aria-pressed={isFull}
      >
        {isFull ? t("viewer.fullscreenExit") : t("viewer.fullscreenEnter")}
      </button>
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
