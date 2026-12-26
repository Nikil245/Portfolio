"use client";

import { BrainCircuit, CodeXml, Database, Layers, MousePointer2, PanelsTopLeft, Server } from "lucide-react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { skills } from "@/data/portfolio";
import { CanvasBoundary } from "../three/CanvasBoundary";
import { narrow, technologies, wide } from "../three/stack";

const StackScene = dynamic(() => import("../three/StackScene"), { ssr: false });
const icons = [CodeXml, PanelsTopLeft, Server, Database, BrainCircuit, Layers];

function StillStack() {
  return technologies.map(([name, symbol, color], index) => {
    const [x, y, radius] = wide.spheres[index];
    const [mx, my, mr] = narrow.spheres[index];
    return (
      <div
        className="stack-ball"
        key={name}
        style={
          {
            "--x": x,
            "--y": y,
            "--r": radius,
            "--mx": mx,
            "--my": my,
            "--mr": mr,
          } as CSSProperties
        }
      >
        <svg fill={color}>
          <use href={"/icons/skills.svg#" + symbol} />
        </svg>
        <span>{name}</span>
      </div>
    );
  });
}

function Cluster() {
  const stage = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [running, setRunning] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => {
    setEnabled(false);
    setReady(false);
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => setRunning(visible && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    // Load Three only as the visitor approaches this section.
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const gl = document.createElement("canvas").getContext("webgl2");
        setEnabled(!!gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
        preload.disconnect();
      },
      { rootMargin: "500px" },
    );
    const preference = () => {
      if (reduced.matches) {
        preload.disconnect();
        onFailure();
      } else {
        preload.observe(stage.current!);
      }
      update();
    };
    preference();
    observer.observe(stage.current!);
    reduced.addEventListener("change", preference);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      preload.disconnect();
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", update);
    };
  }, [onFailure]);

  return (
    <figure className="stack-figure" aria-hidden="true">
      <div ref={stage} className="stack-stage">
        {!ready && <StillStack />}
        {enabled && (
          <CanvasBoundary onFailure={onFailure}>
            <StackScene running={running} onReady={onReady} onFailure={onFailure} />
          </CanvasBoundary>
        )}
      </div>
      <figcaption className="stack-hint mono" style={{ visibility: ready ? "visible" : "hidden" }}>
        <MousePointer2 size={16} /> MOVE CURSOR TO SCATTER · PLAY WITH THE STACK
      </figcaption>
    </figure>
  );
}

export function Skills() {
  return (
    <section className="skills-theme" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">MY TECH STACK.</h2>
      <Cluster />
      <div className="wrap skills-grid">
        {skills.map(({ title, items }, index) => {
          const Icon = icons[index];
          return (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>
                <Icon aria-hidden />
                {title}
                <span className="mono" aria-hidden>
                  (0{index + 1})
                </span>
              </h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
