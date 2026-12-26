"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/portfolio";

export function Dashboard({ screens }: { screens: Shot[] }) {
  const [index, setIndex] = useState(0);
  const shot = screens[index];
  return (
    <figure className="dashboard">
      <div className="art" aria-live="polite">
        <Image key={shot.src} fill src={shot.src} alt={shot.alt} sizes="(max-width:900px) 88vw, 52vw" />
      </div>
      <figcaption role="group" aria-label="Dashboard preview">
        {["Analytics", "Inventory", "Sign in"].map((item, i) => (
          <button key={item} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {item}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
