import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile, education } from "@/data/portfolio";
import { Label, ResumeLinks } from "../ui/Common";

export function About() {
  return (
    <section id="about" className="paper section">
      <div className="wrap">
        <Label num="01">About me</Label>
        <h2 data-enter>
          AI engineering student.
          <br />
          <span>Full-stack developer.</span>
        </h2>
        <div className="about-grid">
          <figure data-enter>
            <div className="portrait">
              <Image
                fill
                quality={90}
                sizes="(max-width:720px) 88vw, 34vw"
                className="object-cover grayscale"
                src={profile.photo}
                alt={profile.name}
              />
            </div>
            <figcaption className="flex items-center gap-2 mono mt-5">
              <MapPin size={15} />
              {profile.location}
            </figcaption>
          </figure>
          <div className="body-copy">
            <p className="lead">{profile.intro}</p>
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
      </div>
    </section>
  );
}
