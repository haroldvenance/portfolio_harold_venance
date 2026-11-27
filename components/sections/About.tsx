"use client";

import { CheckCircle2 } from "lucide-react";
import { usePrefs } from "@/components/Preferences";
import { Rich } from "@/components/ui/Rich";

export default function About() {
  const { t } = usePrefs();

  return (
    <section className="section-wrap section-block" id="about" aria-labelledby="about-title">
      <h2 className="section-title" id="about-title">{t.about.h2.join("")}</h2>
      <div className="about-grid">
        <p className="about-lead"><Rich parts={t.about.lead} as="em" /></p>
        <div className="about-copy">
          <p>{t.about.body}</p>
          <ul className="principles">
            {t.about.principles.map((label) => <li key={label}><CheckCircle2 size={16} aria-hidden="true" /> {label}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
