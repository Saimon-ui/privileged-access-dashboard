"use client";
import { Shield, AlertTriangle, Sun, Moon, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header({ criticalCount }) {
  const [time, setTime] = useState("");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="header">
      <div style={{ display:"flex", alignItems:"center", gap:16 }}>
        <div className="header-brand">
          <div className="header-icon"><Shield size={16} color="#fff" /></div>
          <div>
            <div className="header-name">PAR Dashboard</div>
            <div className="header-desc">Privileged Access Risk Monitor</div>
          </div>
        </div>
        <nav style={{ display:"flex", gap:2, marginLeft:8 }}>
          <Link href="/" className="nav-tab active" style={{ fontSize:12, padding:"8px 12px" }}>Dashboard</Link>
          <Link href="/settings" className="nav-tab" style={{ fontSize:12, padding:"8px 12px" }}>Settings</Link>
        </nav>
      </div>
      <div className="header-right">
        {criticalCount > 0 && (
          <div className="header-pill pill-red"><AlertTriangle size={11} />{criticalCount} Critical</div>
        )}
        <div className="live-badge"><span className="live-ring" />Live</div>
        <button className="theme-btn" onClick={() => setDark(d => !d)}>
          {dark ? <Sun size={13} /> : <Moon size={13} />}
          {dark ? "Light" : "Dark"}
        </button>
        <div className="header-time">{time}</div>
      </div>
    </header>
  );
}
