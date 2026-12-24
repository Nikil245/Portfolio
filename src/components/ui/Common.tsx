import { Mail, ArrowUpRight, Download } from "lucide-react";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { resumeFile } from "@/lib/site";

const icons = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Instagram: FiInstagram,
  Email: Mail,
  LeetCode: SiLeetcode,
  HackerRank: SiHackerrank,
};
export function Socials({ coding = false }: { coding?: boolean }) {
  const links = { ...profile.social, Email: profile.email && "mailto:" + profile.email };
  const keys: (keyof typeof links)[] = coding
    ? ["GitHub", "LeetCode", "HackerRank"]
    : ["GitHub", "LinkedIn", "Instagram", "Email"];
  return (
    <div className={coding ? "flex flex-wrap gap-6" : "socials flex items-center"}>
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
              {coding && (
                <>
                  {k}
                  <ArrowUpRight size={16} />
                </>
              )}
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
          View resume <ArrowUpRight />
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
