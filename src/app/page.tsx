import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey, Credentials } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { profile, education } from "@/data/portfolio";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: site.href,
    jobTitle: profile.title,
    image: profile.photo ? new URL(profile.photo, site).href : undefined,
    sameAs: Object.values(profile.social).filter(Boolean),
    affiliation: { "@type": "CollegeOrUniversity", name: education.college },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Skills />
      <Credentials />
      <Contact />
    </>
  );
}
