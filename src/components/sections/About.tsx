import { profile, education } from "@/data/portfolio";
import { ResumeLinks } from "../ui/Common";

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-grid wrap">
        <h2 id="about-title">
          <span>ABOUT ME</span>
        </h2>
        <div className="about-avatar-slot" aria-hidden />
        <div className="about-copy">
          <p>{profile.intro}</p>
          <p>
            I’m in the final year of my {education.degree} at {education.college} (MITE).
          </p>
          <p>{profile.approach}</p>
          <p>{profile.learning}</p>
          {profile.available && <p>{profile.goal}</p>}
          <div className="flex flex-wrap gap-3 pt-3">
            <ResumeLinks download />
          </div>
        </div>
      </div>
    </section>
  );
}
