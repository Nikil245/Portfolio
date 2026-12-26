import { Mail, ArrowUpRight, Download } from "lucide-react";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { resumeFile } from "@/lib/site";

const icons = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Instagram: FiInstagram,
  Email: Mail,
};
export function Socials() {
  const links = { ...profile.social, Email: profile.email && "mailto:" + profile.email };
  const keys = ["GitHub", "LinkedIn", "Instagram", "Email"] as const;
  return (
    <div className="socials flex items-center">
      {keys.map((k) => {
        const Icon = icons[k];
        return (
          links[k] && (
            <a
              key={k}
              className="inline-flex items-center gap-2"
              href={links[k]}
              target={k === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={k}
            >
              <Icon size={20} strokeWidth={1.75} aria-hidden />
            </a>
          )
        );
      })}
    </div>
  );
}

export function Availability() {
  return (
    profile.available && (
      <span className="status inline-flex items-center gap-3">
        <i />
        {profile.availability}
      </span>
    )
  );
}

export function Label({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <div className="label mono">
      <span>({num})</span> {children}
    </div>
  );
}

export function ResumeLinks({ download = false }: { download?: boolean }) {
  const href = resumeFile();
  return (
    href && (
      <>
        <a className="btn" href={href} target="_blank" rel="noopener">
          View Résumé <ArrowUpRight />
        </a>
        {download && (
          <a className="btn" href={href} download>
            Download PDF <Download />
          </a>
        )}
      </>
    )
  );
}
