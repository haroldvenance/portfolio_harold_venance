"use client";

import { usePrefs } from "@/components/Preferences";
import ZalaLogo from "@/components/ui/ZalaLogo";

export default function Experience() {
  const { t } = usePrefs();

  return (
    <section className="section-wrap section-block" id="experience" aria-labelledby="experience-title">
      <h2 className="section-title" id="experience-title">{t.experience.h2.join("")}</h2>
      <ol className="timeline">
        {t.experience.items.map((job) => (
          <li className={job.isFounder ? "timeline-item is-founder" : "timeline-item"} key={`${job.company}-${job.period}`}>
            <p className="timeline-period">{job.period}</p>
            <div className="timeline-content">
              <div className="timeline-title">
                <h3>{job.role}</h3>
                {job.isFounder ? <ZalaLogo height={24} alt={job.company} /> : <span className="company-name">{job.company}</span>}
              </div>
              <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
