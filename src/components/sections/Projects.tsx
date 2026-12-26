import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { Label } from "../ui/Common";
import { ProjectArt } from "../ui/ProjectArt";
import { Dashboard } from "../ui/Dashboard";
import { VideoButton } from "../ui/Media";

export function ProjectLinks({ project: p, video = true }: { project: Project; video?: boolean }) {
  return (
    <div className="project-links flex flex-wrap items-center">
      {video && p.video && <VideoButton poster={p.screenshots[0]?.src} src={p.video} title={p.title} />}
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

function Showcase({ project: p }: { project: Project }) {
  if (p.slug === "vidyaerp")
    return (
      <Image
        src="/images/projects/vidyaerp/assistant.png"
        alt="VidyaERP assistant workspace with suggested tasks and an execution log"
        width={1920}
        height={1119}
        className="h-auto w-full rounded-[5px]"
        unoptimized
      />
    );
  if (p.slug === "gdarena" && p.video && p.screenshots.length)
    return (
      <VideoButton src={p.video} title={p.title} poster={p.screenshots[0].src}>
        <ProjectArt project={p} />
      </VideoButton>
    );
  if (p.slug === "colour-your-drape" && p.screenshots.length >= 6)
    return <Dashboard screens={[p.screenshots[0], p.screenshots[1], p.screenshots[5]]} />;
  return (
    <Link
      href={"/projects/" + p.slug}
      className="project-image"
      aria-label={"View " + p.title + " case study"}
    >
      <ProjectArt project={p} />
    </Link>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section projects-theme">
      <div className="wrap">
        <Label num="01">Portfolio</Label>
        <h2 data-enter>
          SELECTED PROJECTS<span>.</span>
        </h2>
        <div className="showcases">
          {projects.map((p, i) => {
            const url = "/projects/" + p.slug;
            return (
              <article key={p.slug} className={"showcase " + p.slug}>
                <div className="project-copy" data-enter>
                  <p className="mono">
                    0{i + 1} &nbsp; / &nbsp; {p.focus}
                  </p>
                  <h3>
                    <Link href={url}>{p.title}</Link>
                  </h3>
                  <p>{p.showcase}</p>
                  <Link className="btn primary" href={url}>
                    Case study <ArrowUpRight />
                  </Link>
                  <ProjectLinks project={p} video={p.slug !== "gdarena" || !p.screenshots.length} />
                </div>
                <div className="preview" data-enter>
                  <Showcase project={p} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
