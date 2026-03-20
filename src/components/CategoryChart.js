"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"var(--surface2)", border:"1px solid var(--border2)", borderRadius:8, padding:"8px 12px", fontFamily:"var(--mono)", fontSize:11 }}>
      <div style={{ color:"var(--text2)", marginBottom:5, fontWeight:600 }}>{label}</div>
      {payload.map(p => <div key={p.name} style={{ color:p.fill, marginBottom:2 }}>{p.name}: {p.value}</div>)}
    </div>
  );
};

export default function CategoryChart({ data }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Issues by Domain</div>
        <div className="card-sub">Severity breakdown across access categories</div>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height={190}>
          <BarChart data={data} margin={{ top:0, right:4, left:-24, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="category" tick={{ fill:"var(--text3)", fontSize:10, fontFamily:"var(--mono)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill:"var(--text3)", fontSize:10, fontFamily:"var(--mono)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip />} />
            <Legend wrapperStyle={{ fontFamily:"var(--font)", fontSize:11, color:"var(--text3)" }} />
            <Bar dataKey="critical" fill="var(--red)" name="Critical" radius={[3,3,0,0]} />
            <Bar dataKey="high" fill="var(--orange)" name="High" radius={[3,3,0,0]} />
            <Bar dataKey="medium" fill="var(--yellow)" name="Medium" radius={[3,3,0,0]} />
            <Bar dataKey="low" fill="var(--green)" name="Low" radius={[3,3,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
