// ─── Risk Score Data ──────────────────────────────────────────────
export const riskTrendData = [
  { time: "00:00", score: 62 },
  { time: "02:00", score: 58 },
  { time: "04:00", score: 71 },
  { time: "06:00", score: 65 },
  { time: "08:00", score: 84 },
  { time: "10:00", score: 79 },
  { time: "12:00", score: 88 },
  { time: "14:00", score: 76 },
  { time: "16:00", score: 91 },
  { time: "18:00", score: 83 },
  { time: "20:00", score: 77 },
  { time: "22:00", score: 69 },
];

// ─── Risk Category Breakdown ──────────────────────────────────────
export const riskCategoryData = [
  { category: "Credentials", critical: 12, high: 24, medium: 38, low: 19 },
  { category: "System", critical: 8, high: 31, medium: 27, low: 42 },
  { category: "Database", critical: 15, high: 19, medium: 44, low: 31 },
  { category: "Cloud", critical: 21, high: 28, medium: 33, low: 25 },
];

// ─── Active Threats ───────────────────────────────────────────────
export const activeThreats = [
  {
    id: "THR-0041",
    severity: "CRITICAL",
    type: "Credential Exposure",
    user: "svc_admin@corp.local",
    resource: "prod-db-primary",
    time: "2 min ago",
    detail: "Service account credentials found in public repository",
  },
  {
    id: "THR-0040",
    severity: "CRITICAL",
    type: "Privilege Escalation",
    user: "jsmith@corp.local",
    resource: "k8s-cluster-prod",
    time: "11 min ago",
    detail: "User elevated to cluster-admin without approval workflow",
  },
  {
    id: "THR-0039",
    severity: "HIGH",
    type: "Excessive Permissions",
    user: "dev_team_role",
    resource: "AWS S3 — prod-backups",
    time: "34 min ago",
    detail: "IAM role grants write access to production backup bucket",
  },
  {
    id: "THR-0038",
    severity: "HIGH",
    type: "Stale Account",
    user: "contractor_bob",
    resource: "VPN + Bastion Host",
    time: "1 hr ago",
    detail: "Terminated contractor account still has active access",
  },
  {
    id: "THR-0037",
    severity: "MEDIUM",
    type: "MFA Bypass Attempt",
    user: "mlee@corp.local",
    resource: "Admin Console",
    time: "2 hr ago",
    detail: "3 failed MFA attempts followed by successful legacy auth",
  },
  {
    id: "THR-0036",
    severity: "MEDIUM",
    type: "Anomalous Access",
    user: "analytics_svc",
    resource: "customer_pii_db",
    time: "3 hr ago",
    detail: "Service account queried 50k records — 10x normal volume",
  },
];

// ─── Summary KPIs ─────────────────────────────────────────────────
export const kpiData = {
  overallRisk: 83,
  criticalAlerts: 2,
  highAlerts: 7,
  totalPrivilegedAccounts: 1247,
  expiredCreds: 38,
  orphanedAccounts: 14,
  mfaCompliance: 73,
  lastScanTime: "2 min ago",
};

// ─── Access Category Stats ────────────────────────────────────────
export const categoryStats = [
  {
    label: "User Accounts & Credentials",
    icon: "user",
    riskScore: 78,
    issues: 34,
    critical: 3,
    detail: "38 expired credentials, 12 shared passwords, 3 root exposures",
    color: "#ff2d55",
  },
  {
    label: "System / Server Access",
    icon: "server",
    riskScore: 65,
    issues: 21,
    critical: 1,
    detail: "14 unpatched privileged hosts, 7 SSH keys without rotation",
    color: "#ff6b35",
  },
  {
    label: "Database & Data Access",
    icon: "database",
    riskScore: 82,
    issues: 29,
    critical: 4,
    detail: "4 DBAs with superuser on prod, 19 apps with broad SELECT grants",
    color: "#ffd60a",
  },
  {
    label: "Cloud & Network Permissions",
    icon: "cloud",
    riskScore: 91,
    issues: 47,
    critical: 8,
    detail: "Over-permissive IAM roles, 8 public S3 buckets, open security groups",
    color: "#00ffe7",
  },
];

// ─── Activity Log ─────────────────────────────────────────────────
export const activityLog = [
  { time: "22:47:03", event: "ALERT TRIGGERED", detail: "Credential leaked — svc_admin@corp.local", level: "critical" },
  { time: "22:45:31", event: "ACCESS GRANTED", detail: "jsmith → k8s-cluster-prod (cluster-admin)", level: "warn" },
  { time: "22:31:18", event: "SCAN COMPLETE", detail: "Cloud IAM scan: 47 findings (8 critical)", level: "info" },
  { time: "22:18:44", event: "POLICY VIOLATION", detail: "dev_team_role: S3 write to prod-backups", level: "warn" },
  { time: "22:03:09", event: "ACCOUNT FLAGGED", detail: "contractor_bob: active post-termination", level: "warn" },
  { time: "21:55:22", event: "MFA ANOMALY", detail: "mlee: legacy auth bypass detected", level: "warn" },
  { time: "21:44:17", event: "SCAN COMPLETE", detail: "Database privilege scan: 29 findings", level: "info" },
  { time: "21:30:00", event: "REMEDIATED", detail: "3 orphaned accounts deprovisioned", level: "safe" },
];
