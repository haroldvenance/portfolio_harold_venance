"use client";

import { usePrefs } from "@/components/Preferences";
import { HardHat, BrainCircuit, BarChart3 } from "lucide-react";
import {
  SiPython, SiRust, SiTypescript, SiFastapi, SiNodedotjs,
  SiPostgresql, SiSolidity, SiEthereum, SiGit, SiDocker,
} from "react-icons/si";

const toolkit = [
  { name: "Python", icon: <SiPython /> },
  { name: "Rust", icon: <SiRust /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "FastAPI", icon: <SiFastapi /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "SQL", icon: <SiPostgresql /> },
  { name: "LLMs / RAG", icon: <BrainCircuit /> },
  { name: "BI / Data", icon: <BarChart3 /> },
  { name: "Solidity", icon: <SiSolidity /> },
  { name: "Ethereum", icon: <SiEthereum /> },
  { name: "Hardhat", icon: <HardHat /> },
  { name: "Git", icon: <SiGit /> },
  { name: "Docker", icon: <SiDocker /> },
];

export default function Toolkit() {
  const { t } = usePrefs();

  return (
    <section className="section-wrap section-block" id="toolkit" aria-labelledby="toolkit-title">
      <h2 className="section-title" id="toolkit-title">{t.toolkit.h2[0]}<br />{t.toolkit.h2[1]}{t.toolkit.h2[2]}</h2>
      <div className="stack-layout">
        <div>
          <p className="stack-body">{t.toolkit.body}</p>
          <ul className="stack-cloud">
            {toolkit.map((item, i) => (
              <li key={item.name} className={i % 4 === 0 ? "highlight" : ""}>
                {item.icon}
                {item.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar"><span /><span /><span /><small>~/harold/engineering</small></div>
          <div className="terminal-body">
            <p><b>➜</b> whoami</p>
            <p className="terminal-result">{t.toolkit.whoami}</p>
            <p><b>➜</b> mission --status</p>
            <p className="terminal-result success">{t.toolkit.mission}<span className="cursor">▌</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
