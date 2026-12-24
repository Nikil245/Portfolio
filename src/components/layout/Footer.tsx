import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Socials } from "../ui/Common";
import { Mark } from "../ui/Mark";

// Compact variant of the brand and copyright groups in Watermelon Footer 1.
export function Footer() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Mark />
          <div>
            <p className="font-medium">{profile.name}</p>
            <p>{profile.title}</p>
          </div>
        </div>
        <Socials />
      </div>
      <div className="flex items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="arrow-link">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
