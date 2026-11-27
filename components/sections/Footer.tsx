"use client";

import { usePrefs } from "@/components/Preferences";
import { profile } from "@/lib/i18n";
import ZalaLogo from "@/components/ui/ZalaLogo";

export default function Footer() {
  const { t } = usePrefs();

  return (
    <footer className="footer">
      <div className="footer-inner section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
          <span className="brand-text">{profile.shortName}<small>{t.ui.role}</small></span>
        </a>
        <p className="footer-tagline">{t.footer.tagline}</p>
        <a className="footer-company" href={profile.company.url} target="_blank" rel="noopener" aria-label={`${t.ui.founder} — ${profile.company.name}`}>
          <span>{t.ui.founder}</span>
          <ZalaLogo height={28} alt={profile.company.name} />
        </a>
        <p className="footer-legal">© {new Date().getFullYear()} {profile.fullName} · {t.ui.fullRole}</p>
        <a className="footer-top" href="#home">{t.footer.top}</a>
      </div>
    </footer>
  );
}
