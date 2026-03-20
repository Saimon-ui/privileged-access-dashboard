"use client";

const C = { critical:"var(--red)", warn:"var(--orange)", info:"var(--blue)", safe:"var(--green)" };

export default function ActivityLog({ logs }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Activity Log</div>
        <div className="card-sub">Recent system events</div>
      </div>
      <div className="log-scroll">
        {logs.map((e,i) => (
          <div key={i} className="log-row">
            <span className="log-time">{e.time}</span>
            <span className="log-dot" style={{ background:C[e.level]||"#fff" }} />
            <div>
              <div className="log-event" style={{ color:C[e.level] }}>{e.event}</div>
              <div className="log-detail">{e.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
