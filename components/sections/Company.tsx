"use client";

import { ArrowUpRight, BarChart3, BrainCircuit, Boxes, Code2, Database } from "lucide-react";
import { usePrefs } from "@/components/Preferences";
import { profile } from "@/lib/i18n";
import ZalaLogo from "@/components/ui/ZalaLogo";

const icons = [BrainCircuit, Boxes, Code2, BarChart3, Database];

export default function Company() {
  const { t } = usePrefs();
  const c = t.company;

  return (
    <section className="section-wrap section-block" id="company" aria-labelledby="company-title">
      <h2 className="section-title" id="company-title">{c.h2.join("")}</h2>
      <div className="company-grid">
        <div className="company-brand">
          <ZalaLogo height={60} alt={c.logoAlt} />
          <p>{c.lead}</p>
          <div className="company-foot">
            <span className="company-founded">{c.founded}</span>
            <a className="button button-primary" href={profile.company.url} target="_blank" rel="noopener">{c.cta} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <ul className="service-list">
          {c.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title}>
                <span className="service-icon"><Icon size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
