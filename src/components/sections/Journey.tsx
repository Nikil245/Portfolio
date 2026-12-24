import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { journey, experience, certifications, coding, interests } from "@/data/portfolio";
import { Label, Socials } from "../ui/Common";

export function Journey() {
  return (
    <div className="paper" id="journey">
      <div className="wrap">
        <section className="section">
          <Label num="04">Education &amp; journey</Label>
          <div className="split">
            <h2 data-enter>My journey.</h2>
            <ol className="timeline">
              {[...journey, ...experience].map((m) => (
                <li key={m.title}>
                  <p className="mono">{m.date}</p>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section compact">
          <Label num="05">Coding practice</Label>
          <div className="split">
            <h2 data-enter>{coding.title}</h2>
            <div className="body-copy">
              <p className="lead">{coding.description}</p>
              <Socials coding />
            </div>
          </div>
        </section>
        {certifications.length > 0 && (
          <section className="section compact">
            <Label num="06">Certifications &amp; activities</Label>
            <h2 data-enter>Credentials.</h2>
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
