import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { Label } from "../ui/Common";
import { ProjectArt } from "../ui/ProjectArt";
import { VideoButton } from "../ui/Media";

export function ProjectLinks({ project: p }: { project: Project }) {
  return (
    <div className="project-links flex flex-wrap items-center">
      {p.video && <VideoButton poster={p.screenshots[0]?.src} src={p.video} title={p.title} />}
      {p.live && (
        <a className="arrow-link" href={p.live} target="_blank" rel="noopener noreferrer">
          Live demo <ArrowUpRight size={17} />
        </a>
      )}
      {p.github && (
        <a className="arrow-link" href={p.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Label num="03">Portfolio</Label>
        <h2 data-enter>Selected projects.</h2>
        <div className="showcases">
          {projects.map((p, i) => {
            const url = "/projects/" + p.slug;
            return (
              <article key={p.slug}>
                <Link
                  href={url}
                  className="project-image"
                  data-enter
                  aria-label={"View " + p.title + " case study"}
                >
                  <ProjectArt project={p} />
                </Link>
                <div className="project-copy">
                  <div>
                    <p className="mono">
                      Project {String(i + 1).padStart(2, "0")}
                      {i === 0 && " / Featured"}
                    </p>
                    <h3>
                      <Link href={url}>
                        {p.title}
                        <ArrowUpRight aria-hidden />
                      </Link>
                    </h3>
                    <p className="subtitle">{p.subtitle}</p>
                  </div>
                  <div>
                    <p>{p.description}</p>
                    <ul className="tags">
                      {p.stack.slice(0, 4).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
                      <Link className="btn primary" href={url}>
                        Case study
                        <ArrowUpRight />
                      </Link>
                      <ProjectLinks project={p} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
