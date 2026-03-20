"use client";
import { User, Server, Database, Cloud } from "lucide-react";

const ICONS = { user:User, server:Server, database:Database, cloud:Cloud };
const COLORS = { user:"var(--red)", server:"var(--orange)", database:"var(--yellow)", cloud:"var(--blue)" };

export default function CategoryStats({ data }) {
  return (
    <div className="domain-grid">
      {data.map((cat,i) => {
        const Icon = ICONS[cat.icon]; const col = COLORS[cat.icon];
        return (
          <div key={cat.label} className="domain-card" style={{ animationDelay:`${i*70}ms` }}>
            <div className="d-top">
              <div className="d-icon" style={{ background:`${col}15` }}>
                <Icon size={16} color={col} />
              </div>
              <div>
                <div className="d-name">{cat.label}</div>
                <div className="d-meta">{cat.issues} issues · {cat.critical} critical</div>
              </div>
            </div>
            <div>
              <div className="d-score-row">
                <span className="d-score-label">Risk Score</span>
                <span className="d-score" style={{ color:col }}>{cat.riskScore}</span>
              </div>
              <div className="d-track">
                <div className="d-fill" style={{ width:`${cat.riskScore}%`, background:col }} />
              </div>
            </div>
            <div className="d-detail">{cat.detail}</div>
          </div>
        );
      })}
    </div>
  );
}
