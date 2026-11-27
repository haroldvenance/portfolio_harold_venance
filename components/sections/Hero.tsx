"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BrainCircuit, ShieldCheck, Boxes } from "lucide-react";
import { usePrefs } from "@/components/Preferences";
import { profile } from "@/lib/i18n";
import { Rich } from "@/components/ui/Rich";
import ZalaLogo from "@/components/ui/ZalaLogo";

type NodeKind = "diamond" | "hex" | string;
const nodes: { x: number; y: number; k: NodeKind }[] = [
  { x: 150, y: 112, k: "diamond" },
  { x: 392, y: 104, k: "01" },
  { x: 62, y: 262, k: "</>" },
  { x: 492, y: 238, k: "∞" },
  { x: 176, y: 384, k: "AI" },
  { x: 410, y: 366, k: "hex" },
];

const ORBIT_A = "M45 238 a235 92 0 1 0 470 0 a235 92 0 1 0 -470 0";
const ORBIT_B = "M90 238 a190 70 0 1 0 380 0 a190 70 0 1 0 -380 0";

function NetworkVisual({ labels }: { labels: { ai: string; aiSub: string; sec: string; chain: string } }) {
  return (
    <div className="network-visual" aria-hidden="true">
      <svg viewBox="0 0 560 460" fill="none" role="presentation">
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#2f6fd6" stopOpacity=".22" />
            <stop offset="1" stopColor="#2f6fd6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="faceTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8be4ee" />
            <stop offset="1" stopColor="#8fb4ff" />
          </linearGradient>
          <linearGradient id="faceLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a84e6" />
            <stop offset="1" stopColor="#1d4fa8" />
          </linearGradient>
          <linearGradient id="faceRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a5af0" />
            <stop offset="1" stopColor="#4a2fb8" />
          </linearGradient>
          <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        <circle cx="280" cy="235" r="215" fill="url(#halo)" />

        {/* Orbites */}
        <g transform="rotate(-14 280 238)">
          <path className="orbit" d={ORBIT_A} />
          <circle className="traveler" r="4.5">
            <animateMotion dur="16s" repeatCount="indefinite" path={ORBIT_A} />
          </circle>
        </g>
        <g transform="rotate(16 280 238)">
          <path className="orbit orbit-inner" d={ORBIT_B} />
          <circle className="traveler alt" r="3.5">
            <animateMotion dur="11s" repeatCount="indefinite" path={ORBIT_B} />
          </circle>
        </g>

        {/* Liaisons */}
        <path className="link ring" d="M392 104 L492 238 L410 366 L176 384 L62 262 L150 112 Z" />
        {nodes.map((n) => (
          <line key={n.k} className="link" x1="280" y1="235" x2={n.x} y2={n.y} />
        ))}

        {/* Cube central */}
        <ellipse cx="280" cy="352" rx="92" ry="16" fill="#2f6fd6" opacity=".28" filter="url(#soft)" />
        <g className="cube">
          <polygon points="210,190 280,230 280,310 210,270" fill="url(#faceLeft)" fillOpacity=".92" stroke="#fff" strokeOpacity=".55" />
          <polygon points="350,190 280,230 280,310 350,270" fill="url(#faceRight)" fillOpacity=".92" stroke="#fff" strokeOpacity=".55" />
          <polygon points="280,150 350,190 280,230 210,190" fill="url(#faceTop)" fillOpacity=".95" stroke="#fff" strokeOpacity=".8" />
          <g stroke="#fff" strokeOpacity=".75" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M244 190 L280 170 L316 190" />
            <path d="M262 199 L280 190 L298 199" />
            <path d="M226 207 V250 M244 217 V262 M262 227 V280" strokeOpacity=".4" />
            <path d="M334 207 V250 M316 217 V262 M298 227 V280" strokeOpacity=".4" />
          </g>
          <g fill="#fff">
            <circle cx="280" cy="170" r="2.6" />
            <circle cx="244" cy="190" r="2.2" />
            <circle cx="316" cy="190" r="2.2" />
            <circle cx="280" cy="190" r="2.2" />
          </g>
        </g>

        {/* Nœuds */}
        {nodes.map((n) => (
          <g key={n.k} transform={`translate(${n.x - 22} ${n.y - 22})`}>
            <rect className="node-box" width="44" height="44" rx="7" />
            {n.k === "diamond" && <path className="node-stroke" d="M22 12 L32 22 L22 32 L12 22 Z" />}
            {n.k === "hex" && <path className="node-stroke" d="M22 12 L30.7 17 L30.7 27 L22 32 L13.3 27 L13.3 17 Z" />}
            {n.k !== "diamond" && n.k !== "hex" && (
              <text className="node-glyph" x="22" y="23">{n.k}</text>
            )}
          </g>
        ))}
      </svg>

      <div className="chip chip-ai"><BrainCircuit size={15} /> {labels.ai} <small>{labels.aiSub}</small></div>
      <div className="chip chip-sec"><ShieldCheck size={15} /> {labels.sec}</div>
      <div className="chip chip-chain"><Boxes size={15} /> {labels.chain}</div>
    </div>
  );
}

export default function Hero() {
  const { t } = usePrefs();
  const [h1a, h1b, h1c, h1d, h1e] = t.hero.h1;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`;

  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="eyebrow"><span className="status-dot" /> {profile.fullName} <span className="eyebrow-line" /></p>
        <h1 id="hero-title">{h1a}<span className="gradient-text">{h1b}</span>{h1c}<br />{h1d}<span className="gradient-text alt">{h1e}</span></h1>
        <p className="hero-subtitle"><Rich parts={t.hero.subtitle} /></p>
        <ul className="hero-tags">
          <li><BrainCircuit size={15} aria-hidden="true" /> {t.hero.tags[0]}</li>
          <li><ShieldCheck size={15} aria-hidden="true" /> {t.hero.tags[1]}</li>
          <li><Boxes size={15} aria-hidden="true" /> {t.hero.tags[2]}</li>
        </ul>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{t.hero.primary} <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="button button-ghost" href={mailto}>{t.hero.secondary} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-meta">
          <a className="founder-chip" href={profile.company.url} target="_blank" rel="noopener" aria-label={`${t.hero.founderLine} — ${profile.company.name}`}>
            <ZalaLogo height={22} alt={profile.company.name} />
            <span>{t.hero.founderLine}</span>
          </a>
          <span className="meta-item"><span className="status-dot" /> {t.hero.availability}</span>
          <span className="meta-item">{t.hero.location} · {t.hero.worldwide}</span>
        </div>
      </motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
        <NetworkVisual labels={t.hero.labels} />
        <p className="art-caption"><span>{t.hero.caption[0]}</span><span>{t.hero.caption[1]}</span></p>
      </motion.div>
    </section>
  );
}
