import { profile, certifications } from "@/data/portfolio";
import { Availability, Label, Socials } from "../ui/Common";
import { ContactForm, CopyConfirm } from "../ui/ContactForm";

export function Contact() {
  const enabled = !!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM);
  return (
    <section id="contact" className="wrap section">
      <Label num={certifications.length ? "07" : "06"}>Contact</Label>
      <h2 data-enter>
        Let’s build something
        <br />
        <span>meaningful.</span>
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
        {profile.email && <ContactForm enabled={enabled} email={profile.email} />}
      </div>
    </section>
  );
}
