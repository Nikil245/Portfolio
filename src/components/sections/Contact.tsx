import { profile, certifications } from "@/data/portfolio";
import { Availability, Label, Socials } from "../ui/Common";
import { ContactForm, CopyConfirm } from "../ui/ContactForm";

export function Contact() {
  const url = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";
  const endpoint = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/.test(url) ? url : "";
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Label num={certifications.length ? "08" : "07"}>Contact</Label>
        <h2 data-enter>
          LET&apos;S TALK<span>.</span>
        </h2>
        <div className="split">
          <div>
            {profile.email && (
              <>
                <a className="mail" href={"mailto:" + profile.email}>
                  {profile.email}
                </a>
                <CopyConfirm email={profile.email} />
              </>
            )}
            {profile.phone && (
              <a className="block" href={"tel:" + profile.phone}>
                {profile.phone}
              </a>
            )}
            <p className="mt-10 mb-3">{profile.location}</p>
            <Availability />
            <div className="mt-6">
              <Socials />
            </div>
          </div>
          {profile.email && <ContactForm endpoint={endpoint} email={profile.email} />}
        </div>
      </div>
    </section>
  );
}
