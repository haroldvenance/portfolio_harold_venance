"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Controls from "@/components/Controls";
import { usePrefs } from "@/components/Preferences";
import { profile } from "@/lib/i18n";

const navIds = ["about", "company", "expertise", "projects", "experience", "contact"] as const;

export default function Header() {
  const { t } = usePrefs();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`;

  return (
    <header className="topbar">
      <a className="skip-link" href="#content">{t.ui.skip}</a>
      <div className="topbar-inner section-wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
          <span className="brand-text">{profile.shortName}<small>{t.ui.role}</small></span>
        </a>
        <nav id="primary-nav" className={menuOpen ? "nav nav-open" : "nav"}>
          {navIds.map((id) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{t.nav[id]}</a>
          ))}
        </nav>
        <div className="topbar-actions">
          <Controls />
          <a className="top-cta" href={mailto}>{t.topCta} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <button type="button" className="menu-toggle" aria-label={t.ui.toggleMenu} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
