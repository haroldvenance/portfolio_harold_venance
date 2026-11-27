"use client";

import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { usePrefs } from "@/components/Preferences";
import { profile } from "@/lib/i18n";

export default function Contact() {
  const { t } = usePrefs();
  const mailto = `mailto:${profile.email}`;

  return (
    <section className="section-wrap section-block contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 className="section-title" id="contact-title">{t.contact.h2[0]} {t.contact.h2[1]}</h2>
        <p>{t.contact.body}</p>
        <a className="button button-primary" href={`${mailto}?subject=${encodeURIComponent(t.contact.mailSubject)}`}>{t.contact.cta} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <ul className="contact-links">
        <li><a href={mailto}><Mail size={18} aria-hidden="true" /><span><small>{t.contact.email}</small>{profile.email}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>
        <li><a href={profile.whatsapp.url} target="_blank" rel="noopener"><MessageCircle size={18} aria-hidden="true" /><span><small>WhatsApp</small>{profile.whatsapp.label}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>
        <li><a href={profile.github.url} target="_blank" rel="noopener me"><Github size={18} aria-hidden="true" /><span><small>GitHub</small>{profile.github.label}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>
        <li><a href={profile.linkedin.url} target="_blank" rel="noopener me"><Linkedin size={18} aria-hidden="true" /><span><small>LinkedIn</small>{profile.linkedin.label}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>
      </ul>
    </section>
  );
}
