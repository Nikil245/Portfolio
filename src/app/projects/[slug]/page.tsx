import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { Workflow } from "@/components/ui/Workflow";
import { ProjectLinks } from "@/components/sections/Projects";
import "./case.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

async function lookup({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await lookup(props);
  const url = "/projects/" + p.slug;
  return {
    title: p.title + " case study",
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: p.title + " — " + p.subtitle,
      description: p.description,
      images: [p.screenshots[0]?.src || "/social.webp"],
    },
  };
}
function Row({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section className="case-row" id={id}>
      <h2 data-enter>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export default async function CaseStudy(props: Props) {
  const p = await lookup(props);
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  return (
    <article className={p.slug === "vidyaerp" ? "case wrap projects-theme vidya-case" : "case wrap"}>
      <div className="flex items-center justify-between gap-3">
        <Link className="arrow-link" href="/#projects">
          <ArrowLeft size={17} />
          All projects
        </Link>
        <span className="mono">Case study / {String(i + 1).padStart(2, "0")}</span>
      </div>
      <h1>{p.title}</h1>
      <div className="case-intro">
        <p className="case-sub">{p.subtitle}</p>
        <ProjectLinks project={p} />
      </div>
      <ProjectArt project={p} priority />
      <Row title="Overview">
        <p className="lead">{p.description}</p>
        {p.contributions && (
          <>
            <h3 className="mono">My contribution{p.team && " / Team of " + p.team}</h3>
            <p>{p.contributions}</p>
          </>
        )}
        <h3 className="mono">Technology</h3>
        <p>{p.stack.join(" · ")}</p>
      </Row>
      <section className="case-story">
        <div data-enter>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </div>
        <div data-enter>
          <h2>The solution</h2>
          <p>{p.solution}</p>
        </div>
      </section>
      {p.screenshots.length > 0 && <ProjectGallery key={p.slug} shots={p.screenshots} />}
      <Row title="Architecture" id="architecture">
        <p className="lead">{p.challengeTitle}</p>
        <p>{p.challenge}</p>
        {p.architecture.map(([label, text], j) => (
          <div className="layer" key={label}>
            <h3>
              <span className="mono">0{j + 1}</span>
              {label}
            </h3>
            <p>{text}</p>
          </div>
        ))}
        {p.slug === "vidyaerp" && <Workflow />}
      </Row>
      <Row title="Features">
        <ul className="features">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Row>
      {p.results && (
        <Row title="Results">
          <p>{p.results}</p>
        </Row>
      )}
      <Row title="Lessons learned">
        <p>{p.lessons}</p>
      </Row>
      <nav aria-label="Project navigation" className="case-nav">
        <Link className="arrow-link" href="/">
          <ArrowLeft size={17} />
          Home
        </Link>
        <Link href={"/projects/" + next.slug}>
          <span className="mono">Next project</span>
          {next.title} <ArrowUpRight />
        </Link>
      </nav>
    </article>
  );
}
