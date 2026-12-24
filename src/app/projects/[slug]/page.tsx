import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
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
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="case-row">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export default async function CaseStudy(props: Props) {
  const p = await lookup(props);
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="case wrap">
      <div className="flex items-center justify-between gap-3">
        <Link className="arrow-link" href="/#projects">
          <ArrowLeft size={17} />
          All projects
        </Link>
        <span className="mono">Case study / {String(i + 1).padStart(2, "0")}</span>
      </div>
      <h1>{p.title}</h1>
      <p className="case-sub">{p.subtitle}</p>
      <ProjectLinks project={p} />
      <ProjectArt project={p} priority />
      <Row title="Overview">
        <p className="lead">{p.description}</p>
        {p.team && <p className="mono mt-5">Team of {p.team}</p>}
        <ul className="tags">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Row>
      <Row title="The problem">
        <p>{p.problem}</p>
      </Row>
      <Row title="The solution">
        <p>{p.solution}</p>
        <ul className="features">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Row>
      <Row title="Architecture">
        {p.architecture.map(([label, text], j) => (
          <div className="layer" key={label}>
            <h3>
              <span className="mono">0{j + 1}</span>
              {label}
            </h3>
            <p>{text}</p>
          </div>
        ))}
      </Row>
      {p.screenshots.length > 0 && <ProjectGallery shots={p.screenshots} />}
      {p.contributions && (
        <Row title="My contribution">
          <p>{p.contributions}</p>
        </Row>
      )}
      <Row title="Engineering challenge">
        <p>{p.challenge}</p>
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
