"use client";

export function SkeletonCard() {
  return (
    <div className="kpi" style={{ animationDelay:"0ms" }}>
      <div className="skeleton" style={{ height:10, width:"60%", marginBottom:8 }} />
      <div className="skeleton" style={{ height:32, width:"50%" }} />
      <div className="skeleton" style={{ height:2, width:"100%", marginTop:4 }} />
    </div>
  );
}

export function SkeletonPanel({ height = 240 }) {
  return (
    <div className="card" style={{ padding:22 }}>
      <div className="skeleton" style={{ height:12, width:"35%", marginBottom:8 }} />
      <div className="skeleton" style={{ height:10, width:"25%", marginBottom:24 }} />
      <div className="skeleton" style={{ height, borderRadius:8 }} />
    </div>
  );
}
