"use client";

import { useState } from "react";
import { BriefcaseBusiness, CalendarDays, GraduationCap, Workflow as Branch } from "lucide-react";

const tasks = [
  {
    name: "Timetable",
    icon: CalendarDays,
    text: "Route a scheduling request to the timetable agent for review.",
  },
  {
    name: "Placements",
    icon: BriefcaseBusiness,
    text: "Filter student records against the criteria for a placement drive.",
  },
  {
    name: "Scholarships",
    icon: GraduationCap,
    text: "Use a prediction model to support a scholarship decision.",
  },
];

export function Workflow() {
  const [active, select] = useState(0);
  return (
    <figure className="workflow ink">
      <figcaption className="mono">
        Agent routing <span>FastAPI / LangGraph</span>
      </figcaption>
      <div className="routing">
        <div className="supervisor">
          <Branch aria-hidden />
          Supervisor
        </div>
        <svg aria-hidden="true" viewBox="0 0 100 300" preserveAspectRatio="none">
          {tasks.map((task, i) => (
            <path
              key={task.name}
              className={active === i ? "signal" : ""}
              vectorEffect="non-scaling-stroke"
              d={`M0 150 C55 150 45 ${i * 100 + 50} 100 ${i * 100 + 50}`}
            />
          ))}
        </svg>
        <div className="agents" role="group" aria-label="Select a specialist workflow">
          {tasks.map(({ name, icon: Icon }, i) => (
            <button key={name} onClick={() => select(i)} aria-pressed={active === i}>
              <Icon aria-hidden /> {name}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite">
        <span key={active}>{tasks[active].text}</span>
      </p>
    </figure>
  );
}
