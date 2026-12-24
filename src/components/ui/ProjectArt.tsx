import Image from "next/image";
import type { Project } from "@/data/portfolio";

export function ProjectArt({ project, priority = false }: { project: Project; priority?: boolean }) {
  const shot = project.screenshots[0];
  if (!shot) return null;
  return (
    <div className={"art " + project.slug}>
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={
          priority || project.slug === "gdarena"
            ? "(max-width:1700px) 87vw, 1500px"
            : "(max-width: 760px) 87vw, 46vw"
        }
        quality={90}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-contain"
      />
    </div>
  );
}
