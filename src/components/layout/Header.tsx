"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X, Menu, Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import { Mark } from "../ui/Mark";

const sections = ["Home", "About", "Skills", "Projects", "Journey", "Contact"];
export function Header({ resume }: { resume: string | null }) {
  const path = usePathname();
  const [active, setActive] = useState("Home");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (path !== "/") return;
    const targets = sections.map((label) => document.getElementById(label.toLowerCase()));
    function update() {
      let selected = 0;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.36) selected = i;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 3)
        selected = sections.length - 1;
      setActive(sections[selected]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  function theme() {
    const doc = document.documentElement;
    const value = doc.dataset.theme === "light" ? "dark" : "light";
    doc.dataset.theme = value;
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }
  const links = sections.map((s) => (
    <a
      key={s}
      href={"/#" + s.toLowerCase()}
      aria-current={s === (path === "/" ? active : "Projects") ? "location" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {s}
    </a>
  ));
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between h-full">
        <a href={path === "/" ? "#home" : "/#home"} className="brand" aria-label="Home">
          <Mark />
        </a>
        <nav className="desktop" aria-label="Main">
          {links}
        </nav>
        <div className="flex items-center header-tools">
          <button className="theme round" aria-label="Toggle light and dark theme" onClick={theme}>
            <Sun />
            <Moon />
          </button>
          {resume && (
            <a href={resume} className="btn small" target="_blank" rel="noopener">
              Resume
              <ArrowUpRight />
            </a>
          )}
          <button
            className="menu-trigger round"
            aria-label="Open navigation"
            onClick={() => dialog.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="mobile-menu" aria-label="Navigation" data-lenis-prevent>
        <div className="wrap">
          <div className="flex justify-between items-center">
            <Mark />
            <button className="round" aria-label="Close navigation" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">{links}</nav>
        </div>
      </dialog>
    </header>
  );
}
