# 🛡️ Privileged Access Risk Dashboard

A production-grade cybersecurity dashboard for monitoring and analyzing privileged access risks across enterprise environments — built with **Next.js 14**, **Recharts**, and a sharp dark cyberpunk aesthetic.

> Built as a portfolio project for internship and scholarship applications in cybersecurity, cloud security, and software engineering.

![Dashboard Preview](./public/preview.png)

---

## 🚀 Features

- **Real-time Risk Score Monitoring** — 24-hour rolling risk trend visualization
- **4 Access Domain Coverage:**
  - 🔑 User Accounts & Credentials
  - 🖥️ System / Server Access
  - 🗄️ Database & Data Access
  - ☁️ Cloud & Network Permissions
- **Active Threat Feed** — Sortable table of live threats with severity badges
- **KPI Cards** — Instant visibility into critical metrics (risk score, MFA compliance, expired creds, orphaned accounts)
- **Risk Breakdown Charts** — Stacked bar charts by severity per domain
- **Activity Log** — Terminal-style event log with color-coded severity levels
- **Cyberpunk Dark Theme** — Orbitron/Fira Code typography, scanline overlay, glow effects

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Charts | [Recharts](https://recharts.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Fonts | Orbitron, Fira Code, DM Sans |

---

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/privileged-access-dashboard.git
cd privileged-access-dashboard

# Install dependencies
npm install

# Run in development mode
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.js       # Root layout + metadata
│   ├── page.js         # Main dashboard page
│   └── globals.css     # Global styles, animations, scanline overlay
├── components/
│   ├── Header.js       # Top navbar with live clock + alert status
│   ├── KPICards.js     # 6-metric KPI card row
│   ├── RiskTrendChart.js   # Area chart – 24hr risk trend
│   ├── CategoryChart.js    # Bar chart – severity by domain
│   ├── CategoryStats.js    # Domain cards with risk bars
│   ├── ThreatTable.js      # Active threats table
│   └── ActivityLog.js      # Terminal-style event log
└── data/
    └── mockData.js     # All mock data (swap for real API)
```

---

## 🔌 Connecting Real Data

The dashboard uses mock data in `src/data/mockData.js`. To connect real data:

1. Replace exports in `mockData.js` with API calls using `fetch` or an SDK (e.g., AWS IAM, Azure AD, CyberArk, BeyondTrust).
2. Use Next.js [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components) or [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) for secure backend data fetching.
3. Add WebSocket or polling for real-time updates.

---

## 🌐 Deploy on Vercel

The easiest way to deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repo to GitHub.
2. Import into [Vercel](https://vercel.com).
3. Deploy — zero config needed.

---

## 📚 Key Security Concepts Demonstrated

- **Privileged Access Management (PAM)** — Monitoring over-privileged accounts, service accounts, and standing access
- **Identity & Access Management (IAM)** — Cloud permission risk scoring, least-privilege detection
- **Zero Trust Principles** — Continuous verification, MFA compliance tracking
- **Risk Scoring** — Multi-factor severity aggregation across access domains
- **Threat Intelligence** — Real-time alert feed with MITRE-aligned event classification

---

## 🎯 Built For

- Cybersecurity internship portfolio
- Cloud security scholarship applications
- Software engineering / full-stack portfolio
- Security operations center (SOC) tool demonstrations

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built with ❤️ and caffeine. Questions? Open an issue or reach out.*
