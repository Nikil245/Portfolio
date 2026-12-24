"use client";

import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const names = ["Trefoil", "Infinity", "Trifold"];

class CanvasBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Exhibit() {
  const [index, setIndex] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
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
    observer.observe(ref.current!);
    update();
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", update);
    };
  }, [onLost]);

  return (
    <figure className="exhibit" ref={ref} aria-label="Interactive metal sculptures">
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/form-0-small.webp"
        media="(max-width:720px)"
      />
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/form-0.webp"
        media="(min-width:721px)"
      />
      <div className="stage">
        <div
          className="model"
          style={{
            backgroundImage: ready
              ? "none"
              : index === 0
                ? undefined
                : 'url("/images/form-' + index + '.webp")',
          }}
          aria-hidden
        >
          {enabled && started && (
            <CanvasBoundary onFailure={onLost}>
              <Scene index={index} running={visible && !paused} onReady={onReady} onLost={onLost} />
            </CanvasBoundary>
          )}
        </div>
        <i />
        <i />
        <i />
        <i />
      </div>
      <figcaption className="flex items-center justify-center">
        <button
          aria-label="Previous sculpture"
          onClick={() => setIndex((index + names.length - 1) % names.length)}
        >
          <ArrowLeft />
        </button>
        <span className="mono" aria-live="polite">
          Fig. 0{index + 1} &nbsp; / &nbsp; {names[index]}
        </span>
        <button aria-label="Next sculpture" onClick={() => setIndex((index + 1) % names.length)}>
          <ArrowRight />
        </button>
        {enabled && (
          <button
            className="pause"
            aria-label={paused || !started ? "Play rotation" : "Pause rotation"}
            onClick={() => {
              if (!started) {
                setStarted(true);
                setPaused(false);
              } else setPaused(!paused);
            }}
          >
            {paused || !started ? <Play /> : <Pause />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
