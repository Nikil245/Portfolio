import { skills } from "@/data/portfolio";
import { Label } from "../ui/Common";
const marks: Record<string, string> = {
  Java: "SiOpenjdk",
  Python: "SiPython",
  JavaScript: "SiJavascript",
  TypeScript: "SiTypescript",
  HTML: "SiHtml5",
  CSS: "SiCss",
  React: "SiReact",
  "Next.js": "SiNextdotjs",
  "Tailwind CSS": "SiTailwindcss",
  "Three.js": "SiThreedotjs",
  FastAPI: "SiFastapi",
  "Node.js": "SiNodedotjs",
  "Express.js": "SiExpress",
  LangGraph: "SiLanggraph",
  "Scikit-learn": "SiScikitlearn",
  PostgreSQL: "SiPostgresql",
  Redis: "SiRedis",
  "Firebase Firestore": "SiFirebase",
  MongoDB: "SiMongodb",
  MySQL: "SiMysql",
  Git: "SiGit",
  GitHub: "SiGithub",
  Docker: "SiDocker",
  Linux: "SiLinux",
  Postman: "SiPostman",
  Kubernetes: "SiKubernetes",
};

export function Skills() {
  return (
    <section id="skills" className="paper section">
      <div className="wrap">
        <Label num="02">Expertise</Label>
        <h2 data-enter>Technical skills.</h2>
        <div className="skills-list">
          {skills.map((s, i) => (
            <div key={s.title} className="skill">
              <h3>
                <span className="mono">0{i + 1}</span>
                {s.title}
              </h3>
              <ul className="flex flex-wrap">
                {s.items.map((item) => {
                  const icon = marks[item];
                  return (
                    <li key={item}>
                      {icon && (
                        <svg aria-hidden fill="currentColor">
                          <use href={"/icons/skills.svg#" + icon} />
                        </svg>
                      )}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
