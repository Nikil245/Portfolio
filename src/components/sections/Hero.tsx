import { ArrowDown, Globe } from "lucide-react";
import { profile } from "@/data/portfolio";
import { HeroAvatar } from "../animations/HeroAvatar";
import { Socials } from "../ui/Common";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" aria-label="HI, I'M NIKIL.">
          <span className="hero-greeting">HI, I&apos;M</span>{" "}
          <HeroAvatar />
          <span className="hero-name">
            NIKIL<span>.</span>
            <svg aria-hidden viewBox="0 0 360 40" fill="currentColor">
              <path d="M3 30C73 8 236-7 341 7c17 2 23 9 11 9C234 9 92 24 9 37c-7 1-12-4-6-7Z" />
            </svg>
          </span>
        </h1>
        <p className="hero-role">{profile.title}</p>
      </div>
      <div className="hero-foot wrap">
        <Socials />
        <a href="#about" className="hero-scroll">
          <ArrowDown size={18} aria-hidden /> Scroll down
        </a>
        <span className="hero-location">
          <Globe size={18} aria-hidden /> {profile.location}
        </span>
      </div>
    </section>
  );
}
