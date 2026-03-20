"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Shield } from "lucide-react";
import Header from "@/components/Header";

function Toggle({ checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="toggle-track" />
    </label>
  );
}

export default function Settings() {
  const router = useRouter();
  const [s, setS] = useState({
    realtime: true, emailAlerts: true, slackAlerts: false, mfaWarn: true,
    orphanAlert: true, scanFreq: 30, riskThreshold: 80, mfaThreshold: 90,
    autoResolve: false, exportInclude: true,
  });
  const set = (k, v) => setS(prev => ({ ...prev, [k]: v }));
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div style={{ background:"var(--bg)", minHeight:"100vh" }}>
      <Header criticalCount={2} />
      <div className="settings-wrap">
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
          <button className="back-btn" onClick={() => router.push("/")}>
            <ArrowLeft size={14} /> Back to Dashboard
          </button>
        </div>
        <div>
          <h1 style={{ fontSize:22, fontWeight:700, color:"var(--text)", letterSpacing:"-0.03em" }}>Settings</h1>
          <p style={{ fontSize:13, color:"var(--text3)", marginTop:4 }}>Configure alerts, scan frequency, and dashboard behavior</p>
        </div>

        {/* Alerts */}
        <div className="settings-section">
          <div className="settings-header">
            <div className="settings-title">Alert Notifications</div>
            <div className="settings-sub">Choose how you receive security alerts</div>
          </div>
          {[
            { key:"realtime", label:"Real-time Alerts", sub:"Show toast notifications for new threats" },
            { key:"emailAlerts", label:"Email Alerts", sub:"Send email for critical severity threats" },
            { key:"slackAlerts", label:"Slack Alerts", sub:"Post to Slack channel on new incidents" },
            { key:"mfaWarn", label:"MFA Warning", sub:"Alert when MFA compliance drops below threshold" },
            { key:"orphanAlert", label:"Orphaned Account Alerts", sub:"Alert when orphaned accounts are detected" },
          ].map(row => (
            <div className="settings-row" key={row.key}>
              <div><div className="settings-row-label">{row.label}</div><div className="settings-row-sub">{row.sub}</div></div>
              <Toggle checked={s[row.key]} onChange={v => set(row.key, v)} />
            </div>
          ))}
        </div>

        {/* Thresholds */}
        <div className="settings-section">
          <div className="settings-header">
            <div className="settings-title">Risk Thresholds</div>
            <div className="settings-sub">Set when alerts are triggered</div>
          </div>
          {[
            { key:"riskThreshold", label:"Risk Score Alert Threshold", sub:`Alert when score exceeds ${s.riskThreshold}`, min:50, max:100 },
            { key:"mfaThreshold", label:"MFA Compliance Threshold", sub:`Warn when MFA drops below ${s.mfaThreshold}%`, min:50, max:100 },
            { key:"scanFreq", label:"Scan Frequency (minutes)", sub:`Scan every ${s.scanFreq} minutes`, min:5, max:120 },
          ].map(row => (
            <div className="settings-row" key={row.key}>
              <div><div className="settings-row-label">{row.label}</div><div className="settings-row-sub">{row.sub}</div></div>
              <input type="range" className="range-input" min={row.min} max={row.max}
                value={s[row.key]} onChange={e => set(row.key, Number(e.target.value))} />
            </div>
          ))}
        </div>

        {/* Behavior */}
        <div className="settings-section">
          <div className="settings-header">
            <div className="settings-title">Dashboard Behavior</div>
            <div className="settings-sub">Control how the dashboard operates</div>
          </div>
          {[
            { key:"autoResolve", label:"Auto-resolve Low Severity", sub:"Automatically mark LOW threats as resolved after 24h" },
            { key:"exportInclude", label:"Include Details in Export", sub:"Include full details when exporting CSV" },
          ].map(row => (
            <div className="settings-row" key={row.key}>
              <div><div className="settings-row-label">{row.label}</div><div className="settings-row-sub">{row.sub}</div></div>
              <Toggle checked={s[row.key]} onChange={v => set(row.key, v)} />
            </div>
          ))}
        </div>

        <div style={{ display:"flex", justifyContent:"flex-end" }}>
          <button onClick={save} style={{
            padding:"10px 24px", borderRadius:8, background:"var(--blue)", color:"#fff",
            border:"none", cursor:"pointer", fontWeight:600, fontSize:13, fontFamily:"var(--font)",
            transition:"opacity 0.15s", opacity: saved ? 0.7 : 1,
          }}>{saved ? "✓ Saved!" : "Save Settings"}</button>
        </div>
      </div>
    </div>
  );
}
