"use client";
import { useState } from "react";
import { Search, Download, CheckCircle } from "lucide-react";

const SEV_ORDER = { CRITICAL:0, HIGH:1, MEDIUM:2, LOW:3 };
const SEV_COLORS = { CRITICAL:"active-red", HIGH:"active-orange", MEDIUM:"active-yellow", LOW:"active-green" };

export default function ThreatTable({ threats: initialThreats }) {
  const [threats, setThreats] = useState(initialThreats);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filters = ["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"];

  const filtered = threats
    .filter(t => filter === "ALL" || t.severity === filter)
    .filter(t => {
      const q = search.toLowerCase();
      return !q || t.type.toLowerCase().includes(q) || t.user.toLowerCase().includes(q) || t.resource.toLowerCase().includes(q);
    });

  const resolve = (id) => setThreats(ts => ts.filter(t => t.id !== id));

  const exportCSV = () => {
    const header = ["ID","Severity","Type","User","Resource","Time"];
    const rows = filtered.map(t => [t.id, t.severity, t.type, t.user, t.resource, t.time]);
    const csv = [header, ...rows].map(r => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv," + encodeURIComponent(csv);
    a.download = "threats.csv"; a.click();
  };

  return (
    <div className="card">
      <div className="card-header">
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
          <div>
            <div className="card-title">Active Threats</div>
            <div className="card-sub">{threats.filter(t=>t.severity==="CRITICAL").length} critical · {threats.length} total</div>
          </div>
          <button className="export-btn" onClick={exportCSV}>
            <Download size={12} /><span>Export CSV</span>
          </button>
        </div>
        <div className="filter-bar">
          {filters.map(f => (
            <button key={f}
              className={`filter-btn ${filter===f ? (f==="ALL"?"active":SEV_COLORS[f]) : ""}`}
              onClick={() => setFilter(f)}>{f}</button>
          ))}
          <div className="search-wrap">
            <Search size={12} className="search-icon" />
            <input className="search-input" placeholder="Search threats..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="t-scroll">
        {filtered.length === 0 ? (
          <div className="empty-state">✓ No threats match your filter</div>
        ) : (
          <table>
            <thead><tr>{["ID","Severity","Type","Account","Resource","Detected",""].map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td className="td-id">{t.id}</td>
                  <td><span className={`sev sev-${t.severity}`}>{t.severity}</span></td>
                  <td className="td-type">{t.type}</td>
                  <td className="td-user">{t.user}</td>
                  <td className="td-resource">{t.resource}</td>
                  <td className="td-time">{t.time}</td>
                  <td><button className="resolve-btn" onClick={() => resolve(t.id)} title="Mark resolved">Resolve</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
