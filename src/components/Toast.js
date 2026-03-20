"use client";
import { useEffect, useState } from "react";

let addToast;
export const toast = (title, msg, level = "critical") => addToast?.({ title, msg, level, id: Date.now() });

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    addToast = (t) => setToasts(ts => [...ts.slice(-3), t]);
    return () => { addToast = null; };
  }, []);

  const dismiss = (id) => setToasts(ts => ts.filter(t => t.id !== id));

  useEffect(() => {
    if (toasts.length === 0) return;
    const id = setTimeout(() => setToasts(ts => ts.slice(1)), 5000);
    return () => clearTimeout(id);
  }, [toasts]);

  const colors = { critical:"var(--red)", warn:"var(--orange)", info:"var(--blue)", safe:"var(--green)" };

  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className="toast">
          <span className="toast-icon" style={{ background: colors[t.level] || colors.info }} />
          <div>
            <div className="toast-title">{t.title}</div>
            <div className="toast-msg">{t.msg}</div>
          </div>
          <button className="toast-close" onClick={() => dismiss(t.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}
