"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";

export default function CaseStudy() {
  const router = useRouter();
  return (
    <div style={{ background:"var(--bg)", minHeight:"100vh" }}>
      <Header criticalCount={2} />
      <div className="case-wrap">
        <button className="back-btn" onClick={() => router.push("/")}>
          <ArrowLeft size={14} /> Back to Dashboard
        </button>
        <h1>Privileged Access Risk Dashboard</h1>
        <p style={{ color:"var(--text3)", fontSize:14 }}>A portfolio case study — cybersecurity monitoring tool</p>

        <div style={{ display:"flex", flexWrap:"wrap", gap:6, margin:"20px 0" }}>
          {["Next.js 14","Recharts","CSS","Real-time UI","IAM","PAM","Zero Trust"].map(t => (
            <span key={t} className="case-tag">{t}</span>
          ))}
        </div>

        <h2>The Problem</h2>
        <p>Enterprise environments grant elevated access to hundreds of users, service accounts, and automated systems. Without centralized visibility, security teams struggle to identify over-privileged accounts, expired credentials, and active threats before they result in a breach.</p>
        <p>Privileged Access Management (PAM) is consistently cited as one of the highest-priority security controls — yet most organizations lack real-time dashboards that surface risk across all access domains simultaneously.</p>

        <h2>The Solution</h2>
        <p>The PAR Dashboard provides a single-pane-of-glass view of privileged access risk across four key domains:</p>
        <ul>
          <li><strong>User Accounts & Credentials</strong> — expired passwords, shared credentials, root exposure</li>
          <li><strong>System / Server Access</strong> — unpatched hosts, unrotated SSH keys</li>
          <li><strong>Database & Data Access</strong> — superuser accounts, broad SELECT grants</li>
          <li><strong>Cloud & Network Permissions</strong> — over-permissive IAM roles, public S3 buckets</li>
        </ul>

        <h2>Key Features</h2>
        <ul>
          <li>Real-time risk scoring with 24-hour trend visualization</li>
          <li>Filterable and searchable threat feed with severity classification</li>
          <li>One-click CSV export for incident reporting</li>
          <li>Live toast notifications for new critical alerts</li>
          <li>Dark/light mode for different work environments</li>
          <li>Configurable alert thresholds via Settings page</li>
        </ul>

        <h2>Technical Decisions</h2>
        <p><strong>Next.js 14 (App Router)</strong> — Chosen for its file-based routing, server components, and Vercel deployment compatibility. The App Router pattern enables future server-side data fetching from real PAM APIs.</p>
        <p><strong>Recharts</strong> — Lightweight, composable charting library built on D3. Provides the AreaChart and BarChart components used for risk trend and severity breakdown visualization.</p>
        <p><strong>Pure CSS (no Tailwind)</strong> — Custom CSS variables enable the dark/light theme system without JavaScript overhead. This also demonstrates CSS fundamentals for technical interviewers.</p>

        <h2>Security Concepts Demonstrated</h2>
        <ul>
          <li><strong>Zero Trust Architecture</strong> — Continuous verification mindset reflected in MFA compliance tracking</li>
          <li><strong>Least Privilege</strong> — Orphaned account and over-permissive role detection</li>
          <li><strong>Risk Scoring</strong> — Multi-factor severity aggregation across access domains</li>
          <li><strong>MITRE ATT&CK alignment</strong> — Threat types map to Privilege Escalation, Credential Access, and Valid Accounts tactics</li>
        </ul>

        <h2>What I Would Add Next</h2>
        <ul>
          <li>Real API integration with CyberArk, BeyondTrust, or AWS IAM</li>
          <li>WebSocket connection for true real-time threat ingestion</li>
          <li>Role-based access control for the dashboard itself</li>
          <li>Automated remediation workflows (deprovisioning orphaned accounts)</li>
          <li>Historical trend analysis and reporting</li>
        </ul>

        <div style={{ marginTop:40, padding:"20px 24px", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:10 }}>
          <div style={{ fontSize:13, fontWeight:600, color:"var(--text)", marginBottom:8 }}>Links</div>
          <div style={{ fontSize:13, color:"var(--text2)", lineHeight:2 }}>
            GitHub: <a href="#" style={{ color:"var(--blue)" }}>github.com/YOUR_USERNAME/privileged-access-dashboard</a><br/>
            Live Demo: <a href="#" style={{ color:"var(--blue)" }}>privileged-access-dashboard.vercel.app</a>
          </div>
        </div>
      </div>
    </div>
  );
}
