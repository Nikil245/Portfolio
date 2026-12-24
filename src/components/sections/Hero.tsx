import { ArrowDown, ArrowDownRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Exhibit } from "../three/Exhibit";
import { Availability, ResumeLinks, Socials } from "../ui/Common";
import { BlurText, Magnet } from "../animations/Intro";

export function Hero() {
  const parts = profile.name.split(" ");
  const last = parts.pop();
  return (
    <section id="home" className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-intro">
          <p className="hello mono">
            <span /> Hello, I’m
          </p>
          <h1 id="hero-title">
            {parts.join(" ")}
            <br />
            {last}.
          </h1>
        </div>
        <div className="hero-copy">
          <p className="manifesto">
            <BlurText text="Building intelligent systems." />
            <br />
            <span>
              <BlurText text="Crafting digital experiences." />
            </span>
          </p>
          <p className="role">
            {profile.title} based in {profile.location}.
          </p>
          <div className="flex items-center actions">
            <Magnet>
              <a href="#projects" className="btn primary">
                Explore my work
                <ArrowDownRight />
              </a>
            </Magnet>
            <ResumeLinks />
          </div>
        </div>
        <Exhibit />
      </div>
      <div className="hero-foot">
        <Socials />
        <a href="#about" className="scroll mono flex items-center gap-3">
          <ArrowDown size={16} /> Scroll down
        </a>
        <Availability />
      </div>
    </section>
  );
}
