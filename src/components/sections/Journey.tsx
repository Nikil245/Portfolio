import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { journey, experience, certifications, interests } from "@/data/portfolio";
import { Timeline } from "../animations/Timeline";
import { Label } from "../ui/Common";

export function Journey() {
  return (
    <div className="journey">
      <section id="journey" aria-labelledby="journey-title">
        <div className="journey-grid wrap">
          <div className="journey-avatar-slot" aria-hidden />
          <h2 id="journey-title">
            MY JOURNEY<span>.</span>
          </h2>
          <Timeline>
            {[...journey, ...experience].map((m) => (
              <li key={m.title}>
                <span className="milestone" aria-hidden>
                  <span className={m.ongoing ? "illuminated ongoing" : "illuminated"} />
                </span>
                <p className="mono">
                  {m.date}
                  {m.ongoing && " | Ongoing"}
                </p>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                {m.detail && <p>{m.detail}</p>}
              </li>
            ))}
          </Timeline>
        </div>
      </section>
    </div>
  );
}

export function Credentials() {
  return (
    <div className="paper qualifications">
      <div className="wrap">
        {certifications.length > 0 && (
          <section className="section compact credentials-section">
            <Label num="07">Certifications &amp; activities</Label>
            <h2 data-enter>CREDENTIALS<span>.</span></h2>
            <ul className="credentials">
              {certifications.map((c) => (
                <li key={c.title}>
                  <span className="mono">{c.date}</span>
                  <h3>{c.title}</h3>
                  <span>{c.issuer}</span>
                  <div className="flex justify-end">
                    {c.url && (
                      <a
                        className="round"
                        href={c.url}
                        aria-label={"Verify " + c.title}
                        title="Verify credential"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ArrowUpRight />
                      </a>
                    )}
                    {c.file && (
                      <a
                        className="round"
                        href={c.file}
                        aria-label={"View certificate for " + c.title}
                        title="View certificate"
                        target="_blank"
                        rel="noopener"
                      >
                        <FileText />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {interests.length > 0 && (
          <section className="section compact">
            <h2>Beyond coding.</h2>
            {interests.map((item) => (
              <article className="split" key={item.title}>
                <h3>{item.title}</h3>
                <div>
                  <p>{item.description}</p>
                  {item.photo && <Image src={item.photo} alt={item.title} width={640} height={480} />}
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
