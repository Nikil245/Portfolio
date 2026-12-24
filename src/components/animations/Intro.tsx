"use client";

// Focused adaptations of React Bits BlurText and Magnet. See public/licenses.
import { motion, useMotionValue, useSpring } from "motion/react";

export function BlurText({ text }: { text: string }) {
  return (
    <span>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="word" style={{ animationDelay: i * 50 + "ms" }}>
          {word}{" "}
        </span>
      ))}
    </span>
  );
}

export function Magnet({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const spring = { stiffness: 235, damping: 23 };
  const dx = useSpring(x, spring),
    dy = useSpring(y, spring);
  return (
    <div
      onPointerMove={(event) => {
        if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) / 18);
        y.set((event.clientY - rect.top - rect.height / 2) / 10);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ x: dx, y: dy }}>{children}</motion.div>
    </div>
  );
}
