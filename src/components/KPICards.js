"use client";
import { ShieldAlert, Users, Key, Fingerprint, UserX } from "lucide-react";

const cards = [
  { key:"overallRisk", label:"Risk Score", icon:ShieldAlert, suffix:"/100", max:100,
    color:(v)=>v>=80?"var(--red)":v>=60?"var(--orange)":"var(--yellow)" },
  { key:"criticalAlerts", label:"Critical Alerts", icon:ShieldAlert, suffix:"active", max:10,
    color:(v)=>v>0?"var(--red)":"var(--green)" },
  { key:"totalPrivilegedAccounts", label:"Privileged Accounts", icon:Users, suffix:"total", max:2000,
    color:()=>"var(--blue)" },
  { key:"expiredCreds", label:"Expired Credentials", icon:Key, suffix:"creds", max:100,
    color:(v)=>v>20?"var(--orange)":"var(--yellow)" },
  { key:"mfaCompliance", label:"MFA Compliance", icon:Fingerprint, suffix:"%", max:100,
    color:(v)=>v>=90?"var(--green)":v>=70?"var(--yellow)":"var(--orange)" },
  { key:"orphanedAccounts", label:"Orphaned Accounts", icon:UserX, suffix:"found", max:50,
    color:()=>"var(--orange)" },
];

export default function KPICards({ data }) {
  return (
    <div className="kpi-grid">
      {cards.map((c,i) => {
        const Icon = c.icon; const val = data[c.key]; const col = c.color(val);
        const pct = Math.min(100, (val / c.max) * 100);
        return (
          <div key={c.key} className="kpi" style={{ animationDelay:`${i*60}ms` }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span className="kpi-label">{c.label}</span>
              <Icon size={13} color={col} />
            </div>
            <div>
              <div className="kpi-val" style={{ color:col }}>{val}
                <span style={{ fontSize:12, fontWeight:400, color:"var(--text3)", marginLeft:4 }}>{c.suffix}</span>
              </div>
            </div>
            <div className="kpi-bar">
              <div className="kpi-bar-fill" style={{ width:`${pct}%`, background:col }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
