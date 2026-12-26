"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X, Menu, Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import { profile } from "@/data/portfolio";
import { Mark } from "../ui/Mark";

const sections = ["Home", "About", "Journey", "Projects", "Skills", "Contact"];
const heroSections = ["Projects", "About", "Skills", "Contact"];
export function Header() {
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
  function toggleTheme() {
    const doc = document.documentElement;
    const value = doc.dataset.theme === "dark" ? "light" : "dark";
    doc.dataset.theme = value;
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }
  const onIntro = path === "/" && ["Home", "About", "Journey"].includes(active);
  let themeClass = "";
  if (onIntro) themeClass = "hero-header";
  else if (path === "/" && active === "Projects") themeClass = "projects-theme";
  else if (path === "/" && (active === "Skills" || active === "Contact")) themeClass = "skills-theme";
  const links = (onIntro ? heroSections : sections).map((s) => (
    <a
      key={s}
      href={"/#" + s.toLowerCase()}
      aria-current={s === (path === "/" ? active : "Projects") ? "location" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {onIntro && s === "Projects" ? "Work" : s}
    </a>
  ));
  return (
    <header className={"site-header " + themeClass}>
      <div className="wrap flex items-center justify-between h-full">
        <a href={path === "/" ? "#home" : "/#home"} className="brand" aria-label="Home">
          <Mark />
        </a>
        <nav className="desktop" aria-label="Main">
          {onIntro ? links : links.slice(0, -1)}
        </nav>
        <div className="flex items-center header-tools">
          <button type="button" className="theme round" onClick={toggleTheme}>
            <Sun aria-hidden />
            <Moon aria-hidden />
            <span className="sr-only to-light">Switch to light mode</span>
            <span className="sr-only to-dark">Switch to dark mode</span>
          </button>
          {onIntro ? (
            <a className="btn small" href={profile.resume} target="_blank" rel="noopener">
              Resume <ArrowUpRight />
            </a>
          ) : (
            <a
              className="btn small"
              href={path === "/" ? "#contact" : "/#contact"}
              aria-current={path === "/" && active === "Contact" ? "location" : undefined}
            >
              Let’s talk <ArrowUpRight />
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
