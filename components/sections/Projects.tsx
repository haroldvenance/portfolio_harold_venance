"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BrainCircuit, LockKeyhole, Network, Terminal, X, ChevronDown, ChevronUp, Database, Code2 } from "lucide-react";
import { usePrefs } from "@/components/Preferences";

const projectMeta = [
  { stack: ["Python", "FastAPI", "RAG", "Vector Search"], icon: BrainCircuit, color: "violet" },
  { stack: ["Solidity", "Ethereum", "Hardhat", "Web3.js"], icon: Network, color: "cyan" },
  { stack: ["FastAPI", "JWT", "Testing", "Docker"], icon: LockKeyhole, color: "blue" },
  { stack: ["Solidity", "ERC-20", "React", "The Graph"], icon: Network, color: "cyan" },
  { stack: ["Python", "Scikit-Learn", "Pandas", "Kafka"], icon: BrainCircuit, color: "violet" },
  { stack: ["Rust", "GraphQL", "PostgreSQL", "Redis"], icon: Database, color: "cyan" },
  { stack: ["Python", "Nmap", "OWASP", "Docker"], icon: LockKeyhole, color: "blue" },
  { stack: ["Airflow", "Spark", "Python", "AWS"], icon: Database, color: "cyan" },
  { stack: ["Solidity", "IPFS", "Next.js", "Ethers.js"], icon: Network, color: "cyan" },
  { stack: ["OpenAI API", "LangChain", "Pinecone", "Node.js"], icon: BrainCircuit, color: "violet" },
  { stack: ["Node.js", "OAuth2", "JWT", "Docker"], icon: Code2, color: "cyan" },
  { stack: ["Cryptography", "Rust", "X25519", "AES-GCM"], icon: LockKeyhole, color: "blue" },
  { stack: ["React", "WebSockets", "D3.js", "Go"], icon: Database, color: "cyan" },
  { stack: ["Solidity", "OpenZeppelin", "Tally", "React"], icon: Network, color: "cyan" },
  { stack: ["Python", "PyTorch", "FAISS", "FastAPI"], icon: BrainCircuit, color: "violet" },
  { stack: ["Rust", "Tokio", "ZeroMQ", "Docker"], icon: Code2, color: "cyan" },
  { stack: ["Burp Suite", "Python", "FastAPI", "OWASP"], icon: LockKeyhole, color: "blue" },
  { stack: ["Python", "TensorFlow", "IoT", "MQTT"], icon: Database, color: "cyan" },
  { stack: ["Web3.js", "Stripe API", "Node.js", "Solidity"], icon: Network, color: "cyan" },
  { stack: ["GPT-4 API", "LangChain", "Python", "Streamlit"], icon: BrainCircuit, color: "violet" },
];

const VISIBLE_BY_DEFAULT = 6;

export default function Projects() {
  const { t } = usePrefs();
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const meta = active !== null ? projectMeta[active] : null;
  const text = active !== null ? t.projects.items[active] : null;

  return (
    <section className="section-wrap section-block" id="projects" aria-labelledby="projects-title">
      <div className="heading-row">
        <h2 className="section-title" id="projects-title">{t.projects.h2}</h2>
        <p className="side-note">{t.projects.side}</p>
      </div>

      <div className="project-grid">
        {projectMeta.map((project, index) => {
          if (!showAll && index >= VISIBLE_BY_DEFAULT) return null;
          const Icon = project.icon;
          const item = t.projects.items[index];
          return (
            <article className={`project-card ${project.color}`} key={item.title}>
              <div className="project-visual" aria-hidden="true">
                <span className="project-tag">{item.type}</span>
                <Icon className="project-glyph" size={64} strokeWidth={1.2} />
              </div>
              <div className="project-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="tech-pills">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <button type="button" className="text-link" onClick={() => setActive(index)}>
                  {t.projects.explore} <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-more">
        <button type="button" className="button button-ghost" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? t.projects.seeLess : t.projects.seeMore}
          {showAll ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
        </button>
      </div>
      <p className="project-disclaimer">{t.projects.disclaimer}</p>

      {active !== null && meta && text && (
        <div className="modal-backdrop" role="presentation" onClick={() => setActive(null)}>
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="modal-close" aria-label={t.ui.close} onClick={() => setActive(null)}>
              <X size={18} />
            </button>
            <p className="modal-kicker">{t.projects.modalIndex} · {text.type}</p>
            <h3 id="modal-title">{text.title}</h3>
            <p>{text.description}</p>
            <div className="modal-note">
              <Terminal size={18} aria-hidden="true" />
              <div>
                <strong>{t.projects.modalNoteTitle}</strong>
                <p>{t.projects.modalNote}</p>
              </div>
            </div>
            <ul className="tech-pills">{meta.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <button type="button" className="button button-primary" onClick={() => setActive(null)}>
              {t.projects.back} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
