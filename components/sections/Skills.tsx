"use client";

import { BrainCircuit, Code2, ShieldCheck, Boxes } from "lucide-react";
import { usePrefs } from "@/components/Preferences";

const icons = [Code2, BrainCircuit, ShieldCheck, Boxes];

export default function Skills() {
  const { t } = usePrefs();

  return (
    <section className="section-wrap section-block" id="expertise" aria-labelledby="skills-title">
      <div className="heading-row">
        <h2 className="section-title" id="skills-title">{t.skills.h2.join("")}</h2>
        <p className="side-note">{t.skills.side[0]}<br />{t.skills.side[1]}</p>
      </div>
      <div className="skill-grid">
        {icons.map((Icon, i) => (
          <article className="skill" key={t.skills.items[i].title}>
            <span className="skill-icon"><Icon size={21} aria-hidden="true" /></span>
            <h3>{t.skills.items[i].title}</h3>
            <ul>{t.skills.items[i].tags.split(" · ").map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
