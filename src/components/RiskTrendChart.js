"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"var(--surface2)", border:"1px solid var(--border2)", borderRadius:8, padding:"8px 12px", fontFamily:"var(--mono)", fontSize:11 }}>
      <div style={{ color:"var(--text3)", marginBottom:3 }}>{label}</div>
      <div style={{ color:"var(--red)", fontWeight:600 }}>Score: {payload[0].value}</div>
    </div>
  );
};

export default function RiskTrendChart({ data }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Risk Score — 24h</div>
        <div className="card-sub">Rolling window · current: 83/100</div>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height={190}>
          <AreaChart data={data} margin={{ top:5, right:4, left:-24, bottom:0 }}>
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--red)" stopOpacity={0.2} />
                <stop offset="100%" stopColor="var(--red)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="time" tick={{ fill:"var(--text3)", fontSize:10, fontFamily:"var(--mono)" }} axisLine={false} tickLine={false} />
            <YAxis domain={[40,100]} tick={{ fill:"var(--text3)", fontSize:10, fontFamily:"var(--mono)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip />} />
            <Area type="monotone" dataKey="score" stroke="var(--red)" strokeWidth={2} fill="url(#rg)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
