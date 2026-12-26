"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import type { Shot } from "@/data/portfolio";

const motionQuery = "(prefers-reduced-motion: reduce)";
function observeMotion(update: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

function Slide({
  shot,
  slot,
  offset,
  position,
  select,
}: {
  shot: Shot;
  slot: number;
  offset: number;
  position: MotionValue<number>;
  select: () => void;
}) {
  // Every card follows the same continuous track, including the wraparound pair.
  const transform = useTransform(position, (value) => {
    const d = slot - value;
    const edge = Math.min(1, Math.abs(d));
    const angle = Math.max(-1, Math.min(1, d)) * 28;
    // Make room for both cards while they pass through the flatter middle pose.
    const x = d * 89 + Math.sign(d) * 3 * Math.sin(edge * Math.PI);
    return `translate3d(calc(${x}% + ${d} * var(--gap)),0,calc(${-edge} * var(--depth))) rotateY(${angle}deg) scale(${1 - edge * 0.15})`;
  });
  const active = offset === 0;
  return (
    <motion.button
      type="button"
      className="gallery-slide"
      style={{ transform }}
      tabIndex={active ? 0 : -1}
      aria-hidden={Math.abs(offset) > 1}
      aria-label={active ? "Enlarge screenshot" : "Show " + shot.alt}
      onClick={select}
    >
      <Image
        src={Math.abs(offset) > 1 && shot.thumbnail ? shot.thumbnail : shot.src}
        alt={shot.alt}
        fill
        draggable={false}
        quality={90}
        sizes="(max-width: 900px) 78vw, (max-width: 1700px) 53vw, 920px"
        className="object-contain"
      />
    </motion.button>
  );
}

export function ProjectGallery({ shots }: { shots: Shot[] }) {
  const initial = shots.length < 2 ? 0 : 1;
  const [slot, setSlot] = useState(initial);
  const target = useRef(initial);
  const position = useSpring(initial, { stiffness: 190, damping: 25, mass: 0.95 });
  const reduce = useSyncExternalStore(
    observeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const hint = useId();
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    base: number;
    span: number;
    moving: boolean;
    start: number;
  } | null>(null);
  const suppress = useRef(false);
  const count = shots.length;
  const wrap = (n: number) => ((n % count) + count) % count;
  const index = wrap(slot);
  const step = useCallback(
    (by: number) => {
      if (count < 2) return;
      if (stage.current?.contains(document.activeElement)) stage.current.focus({ preventScroll: true });
      const next = target.current + by;
      target.current = next;
      setSlot(next);
      setZoom(false);
      if (reduce || dialog.current?.open || Math.abs(next - position.get()) > 1.5) position.jump(next);
      else position.set(next);
    },
    [count, position, reduce],
  );

  useEffect(() => {
    const el = stage.current;
    if (!el || count < 2) return;
    // Only respond to horizontal gestures. Leave page scrolling and zoom native.
    let pixels = 0;
    let lastInput = 0;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey || drag.current || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if (e.timeStamp - lastInput > 160 || pixels * e.deltaX < 0) pixels = 0;
      lastInput = e.timeStamp;
      if (Math.abs(pixels) >= 50) return;
      pixels += e.deltaX * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      if (Math.abs(pixels) >= 50) step(Math.sign(pixels));
    }
    el.addEventListener("wheel", wheel, { passive: true });
    return () => el.removeEventListener("wheel", wheel);
  }, [step, count]);

  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || count < 2) return;
    suppress.current = false;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      base: position.get(),
      span: e.currentTarget.clientWidth * 0.6,
      moving: false,
      start: e.timeStamp,
    };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.moving) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      g.moving = true;
      suppress.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!reduce) position.jump(g.base - Math.max(-1, Math.min(1, dx / g.span)));
  }
  function finish(e: PointerEvent<HTMLDivElement>) {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    if (!g.moving) return;
    e.currentTarget.focus({ preventScroll: true });
    const dx = g.x - e.clientX;
    const threshold = Math.min(g.span * 0.19, 75);
    const swipe = Math.abs(dx) > threshold || (Math.abs(dx) > 18 && e.timeStamp - g.start < 240);
    step(e.type === "pointerup" && swipe ? Math.sign(dx) : 0);
  }
  function enlarge() {
    position.jump(target.current);
    setOpen(true);
    dialog.current?.showModal();
  }
  const counter = String(index + 1).padStart(2, "0") + " / " + String(count).padStart(2, "0");
  const controls = count > 1 && (
    <div className="gallery-controls">
      <button className="round" aria-label="Previous screenshot" onClick={() => step(-1)}>
        <ArrowLeft />
      </button>
      <span className="mono">{counter}</span>
      <button className="round" aria-label="Next screenshot" onClick={() => step(1)}>
        <ArrowRight />
      </button>
    </div>
  );
  return (
    <section
      className="gallery"
      data-enter={shots[0].title ? "" : undefined}
      aria-label="Screenshot gallery"
      aria-roledescription="carousel"
      aria-describedby={hint}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <span id={hint} className="sr-only">
        Swipe horizontally or use the arrow keys to change screenshots. Select a screen to enlarge it.
      </span>
      <div className="viewer-bar">
        <h2>Product screens</h2>
        {controls}
      </div>
      <div
        className="gallery-stage"
        ref={stage}
        tabIndex={-1}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={(e) => {
          if (e.target === e.currentTarget) finish(e);
        }}
        onPointerLeave={(e) => {
          if (!drag.current?.moving) finish(e);
        }}
        onKeyDown={(e) => {
          suppress.current = false;
          if (e.target === stage.current && e.key === "Enter") enlarge();
        }}
      >
        {(count <= 1 ? [0] : [-2, -1, 0, 1, 2]).map((offset) => {
          const n = slot + offset;
          return (
            <Slide
              key={n}
              slot={n}
              offset={offset}
              shot={shots[wrap(n)]}
              position={position}
              select={() => {
                if (suppress.current) return;
                if (offset) step(Math.sign(offset));
                else enlarge();
              }}
            />
          );
        })}
      </div>
      <div className="gallery-caption" aria-live="polite" aria-atomic="true">
        <motion.p
          key={slot}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26 }}
        >
          <span className="sr-only">{counter} </span>
          {shots[index].title && <strong className="screen-title">{shots[index].title}</strong>}
          {shots[index].alt}
        </motion.p>
        <button className="round" aria-label="Open fullscreen" onClick={enlarge}>
          <Maximize2 />
        </button>
      </div>
      {count > 1 && (
        <div className="screen-index" role="group" aria-label="Jump to screenshot">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              aria-pressed={i === index}
              aria-label={`Screen ${i + 1}, ${shot.alt}`}
              onClick={() => step(i - index)}
            >
              <Image alt="" fill src={shot.thumbnail ?? shot.src} sizes="84px" className="object-contain" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        data-lenis-prevent
        className="viewer lightbox"
        aria-label="Enlarged screenshot"
        onClose={() => {
          setOpen(false);
          setZoom(false);
          if (!stage.current?.contains(document.activeElement)) stage.current?.focus({ preventScroll: true });
        }}
      >
        <div className="viewer-bar">
          {controls}
          <button
            className="round"
            aria-label={zoom ? "Fit screenshot" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button className="round" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div key={index} className="relative min-h-0 overflow-auto" data-lenis-prevent>
          {open && (
            <Image
              src={shots[index].src}
              alt={shots[index].alt}
              unoptimized
              width={1920}
              height={1115}
              className={zoom ? "w-[max(1400px,150%)] max-w-none h-auto" : "w-full h-full object-contain"}
            />
          )}
        </div>
        <p aria-live="polite">{shots[index].alt}</p>
      </dialog>
    </section>
  );
}
