"use client";

import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CanvasBoundary } from "./CanvasBoundary";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const names = ["The Intelligence Engine", "Trefoil", "Infinity", "Trifold"];

export function Exhibit() {
  const [index, setIndex] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const onLost = useCallback(() => {
    setEnabled(false);
    setReady(false);
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const update = () => {
      if (
        motion.matches ||
        nav.connection?.saveData ||
        (nav.deviceMemory ?? 8) < 4 ||
        navigator.hardwareConcurrency < 4
      )
        return onLost();
      const gl = document
        .createElement("canvas")
        .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      setEnabled(!!gl);
      // A visitor on a touch device can opt into downloading the WebGL renderer.
      setStarted(!matchMedia("(pointer: coarse), (max-width: 720px)").matches);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
    let inView = false;
    const visibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    });
    document.addEventListener("visibilitychange", visibility);
    observer.observe(ref.current!.querySelector(".stage")!);
    update();
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", update);
    };
  }, [onLost]);

  const playing = started && !paused;
  function change(by: number) {
    setReady(false);
    setIndex((index + by + names.length) % names.length);
  }

  return (
    <figure className="exhibit" ref={ref} aria-label="Interactive 3D models">
      {index === 0 && (
        <span className="sr-only">Orbiting AI agents exchange signals with a central processing core.</span>
      )}
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/engine-small.webp"
        media="(max-width:720px)"
      />
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/engine.webp"
        media="(min-width:721px)"
      />
      <div className="stage">
        <div
          className="model"
          style={{
            backgroundImage: ready ? "none" : index ? `url(/images/form-${index - 1}.webp)` : undefined,
          }}
          aria-hidden
        >
          {enabled && started && (visible || ready) && (
            <CanvasBoundary onFailure={onLost}>
              <Scene index={index} running={visible && !paused} onReady={onReady} onLost={onLost} />
            </CanvasBoundary>
          )}
        </div>
      </div>
      <figcaption>
        <span className="mono" aria-live="polite">
          <b>Fig. 0{index + 1}</b> {names[index]}
        </span>
        <div className="model-controls">
          <button aria-label="Previous model" onClick={() => change(-1)}>
            <ArrowLeft />
          </button>
          {enabled && (
            <button
              aria-label={playing ? "Pause animation" : "Play animation"}
              onClick={() => {
                setStarted(true);
                setPaused(playing);
              }}
            >
              {playing ? <Pause /> : <Play />}
            </button>
          )}
          <button aria-label="Next model" onClick={() => change(1)}>
            <ArrowRight />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
