"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import KPICards from "@/components/KPICards";
import RiskTrendChart from "@/components/RiskTrendChart";
import CategoryChart from "@/components/CategoryChart";
import CategoryStats from "@/components/CategoryStats";
import ThreatTable from "@/components/ThreatTable";
import ActivityLog from "@/components/ActivityLog";
import ToastContainer, { toast } from "@/components/Toast";
import { SkeletonCard, SkeletonPanel } from "@/components/SkeletonLoader";
import { kpiData, riskTrendData, riskCategoryData, categoryStats, activeThreats, activityLog } from "@/data/mockData";
import Link from "next/link";

export default function Dashboard() {
  const [loaded, setLoaded] = useState(false);
  const [kpis, setKpis] = useState(kpiData);
  const [trend, setTrend] = useState(riskTrendData);

  // Simulate loading
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);

  // Show welcome toast
  useEffect(() => {
    if (!loaded) return;
    setTimeout(() => toast("2 Critical Alerts", "Credential exposure detected — svc_admin@corp.local", "critical"), 1200);
    setTimeout(() => toast("MFA Compliance Low", "73% compliance — below 90% threshold", "warn"), 3000);
  }, [loaded]);

  // Fake real-time updates every 30s
  useEffect(() => {
    const id = setInterval(() => {
      setKpis(prev => ({
        ...prev,
        overallRisk: Math.min(100, Math.max(60, prev.overallRisk + (Math.random() > 0.5 ? 1 : -1))),
        mfaCompliance: Math.min(100, Math.max(65, prev.mfaCompliance + (Math.random() > 0.4 ? 1 : -1))),
      }));
      setTrend(prev => {
        const last = prev[prev.length - 1];
        const newScore = Math.min(100, Math.max(50, last.score + Math.round((Math.random()-0.45)*4)));
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
        return [...prev.slice(1), { time: timeStr, score: newScore }];
      });
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ background:"var(--bg)", minHeight:"100vh" }}>
      <ToastContainer />
      <Header criticalCount={kpis.criticalAlerts} />
      <main className="wrap">

        {/* Status + case study link */}
        <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
          <div className="statusbar" style={{ flex:1 }}>
            <strong>{kpis.criticalAlerts} critical alerts</strong> require immediate attention
            <span className="dot">·</span>
            Last scan {kpis.lastScanTime}
            <span className="dot">·</span>
            MFA compliance {kpis.mfaCompliance}% — below 90% threshold
          </div>
          <Link href="/case-study" style={{ fontSize:12, color:"var(--blue)", textDecoration:"none", whiteSpace:"nowrap", flexShrink:0 }}>
            View Case Study →
          </Link>
        </div>

        {/* KPIs — skeleton while loading */}
        {!loaded ? (
          <div className="kpi-grid">{[...Array(6)].map((_,i) => <SkeletonCard key={i} />)}</div>
        ) : (
          <KPICards data={kpis} />
        )}

        {/* Charts */}
        {!loaded ? (
          <div className="charts-row"><SkeletonPanel /><SkeletonPanel /></div>
        ) : (
          <div className="charts-row">
            <RiskTrendChart data={trend} />
            <CategoryChart data={riskCategoryData} />
          </div>
        )}

        {/* Domain cards */}
        <div>
          <div className="section-label">Access Domains</div>
          {!loaded ? (
            <div className="domain-grid">{[...Array(4)].map((_,i) => (
              <div key={i} className="card" style={{ padding:22 }}>
                <div className="skeleton" style={{ height:36, width:36, borderRadius:8, marginBottom:12 }} />
                <div className="skeleton" style={{ height:12, width:"70%", marginBottom:6 }} />
                <div className="skeleton" style={{ height:10, width:"45%", marginBottom:20 }} />
                <div className="skeleton" style={{ height:3 }} />
              </div>
            ))}</div>
          ) : (
            <CategoryStats data={categoryStats} />
          )}
        </div>

        {/* Threats + Log */}
        <div className="bottom-row">
          <ThreatTable threats={activeThreats} />
          <ActivityLog logs={activityLog} />
        </div>

        <div className="footer">
          PAR Dashboard · Privileged Access Risk Monitor · Next.js + Recharts ·{" "}
          <Link href="/case-study" style={{ color:"var(--blue)" }}>Case Study</Link>
          {" · "}
          <Link href="/settings" style={{ color:"var(--blue)" }}>Settings</Link>
        </div>
      </main>
    </div>
  );
}
