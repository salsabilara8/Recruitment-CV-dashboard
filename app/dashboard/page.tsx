"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { useRouter } from "next/navigation";

const CANDIDATES = [
  { id: 1, name: "Dhimas Adit", email: "dhimas@gmail.com", major: "Teknik Informatika", status: "Passed", initials: "DA", color: "#5483B3" },
  { id: 2, name: "Sari Dewi", email: "sari@gmail.com", major: "Sistem Informasi", status: "Need Evaluation", initials: "SD", color: "#7DA0CA" },
  { id: 3, name: "Budi Santoso", email: "budi@gmail.com", major: "Teknik Elektro", status: "Passed", initials: "BS", color: "#5483B3" },
  { id: 4, name: "Rina Kusuma", email: "rina@gmail.com", major: "Teknik Informatika", status: "Attempted", initials: "RK", color: "#052659" },
  { id: 5, name: "Agus Pratama", email: "agus@gmail.com", major: "Ilmu Komputer", status: "Passed", initials: "AP", color: "#7DA0CA" },
  { id: 6, name: "Lestari Wulan", email: "lestari@gmail.com", major: "Teknik Telekomunikasi", status: "Attempted", initials: "LW", color: "#5483B3" },
];

const BAR_DATA = [
  { month: "Jan", attempted: 65, passed: 85 },
  { month: "Feb", attempted: 68, passed: 55 },
  { month: "Mar", attempted: 42, passed: 54 },
  { month: "Apr", attempted: 79, passed: 90 },
  { month: "Mei", attempted: 70, passed: 83 },
  { month: "Jun", attempted: 70, passed: 48 },
];

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Passed" ? "status-badge status-passed" :
    status === "Attempted" ? "status-badge status-attempted" :
    "status-badge status-need-eval";
  return <span className={cls}>{status}</span>;
}

function BarChart() {
  const maxVal = 100;
  const chartH = 160;
  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", gap: 0 }}>
        <div style={{ width: 36, display: "flex", flexDirection: "column", justifyContent: "space-between", height: chartH, paddingBottom: 24 }}>
          {["100%","80%","60%","40%","20%"].map(l => (
            <span key={l} style={{ fontSize: 10, color: "rgba(125,160,202,0.45)", textAlign: "right" }}>{l}</span>
          ))}
        </div>
        <div style={{ flex: 1, position: "relative" }}>
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${i * 25}%`, height: 1, background: "rgba(84,131,179,0.1)" }} />
          ))}
          <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: chartH, padding: "0 4px" }}>
            {BAR_DATA.map((d) => (
              <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 3, alignItems: "flex-end", width: "100%" }}>
                  <div style={{ flex: 1, height: `${(d.attempted / maxVal) * (chartH - 24)}px`, background: "var(--blue-primary)", borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
                  <div style={{ flex: 1, height: `${(d.passed / maxVal) * (chartH - 24)}px`, background: "var(--blue-light)", borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
                </div>
                <span style={{ fontSize: 10, color: "rgba(125,160,202,0.6)", marginTop: 6, whiteSpace: "nowrap" }}>{d.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DonutChart() {
  const total = 20; const meets = 14; const doesNot = 6;
  const r = 60; const cx = 80; const cy = 80;
  const circ = 2 * Math.PI * r;
  const meetsArc = (meets / total) * circ;
  const doesNotArc = (doesNot / total) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(84,131,179,0.1)" strokeWidth="20" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ef4444" strokeWidth="20"
          strokeDasharray={`${doesNotArc} ${circ - doesNotArc}`}
          strokeDashoffset={circ * 0.25} strokeLinecap="round" style={{ opacity: 0.85 }} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--blue-light)" strokeWidth="20"
          strokeDasharray={`${meetsArc} ${circ - meetsArc}`}
          strokeDashoffset={circ * 0.25 - doesNotArc} strokeLinecap="round" style={{ opacity: 0.9 }} />
        <text x={cx} y={cy - 8} textAnchor="middle" fontSize="11" fill="rgba(193,232,255,0.6)" fontFamily="DM Sans">Total</text>
        <text x={cx} y={cy + 8} textAnchor="middle" fontSize="20" fill="#fff" fontFamily="Syne" fontWeight="800">{total}</text>
        <text x={cx} y={cy + 24} textAnchor="middle" fontSize="11" fill="rgba(193,232,255,0.6)" fontFamily="DM Sans">Candidates</text>
      </svg>
      <div className="donut-legend">
        <div className="donut-legend-item"><div className="donut-legend-dot" style={{ background: "#ef4444" }} />Does not meet ({doesNot})</div>
        <div className="donut-legend-item"><div className="donut-legend-dot" style={{ background: "var(--blue-light)" }} />Meets ({meets})</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const filtered = CANDIDATES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.major.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <AppShell>
      <div className="stats-grid" style={{ marginBottom: 22 }}>
        {[
          { num: 20, label: "Total Candidates", icon: "👥" },
          { num: 8, label: "Evaluation", icon: "📊" },
          { num: 9, label: "Attempted", icon: "↕" },
          { num: 6, label: "Passed", icon: "✓" },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div>
              <div className="stat-number">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
            <div className="stat-icon" style={{ fontSize: 16 }}>{s.icon}</div>
          </div>
        ))}
      </div>

      <div className="chart-area">
        <div className="chart-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span className="chart-card-title">Application Statistics</span>
            <div className="chart-legend">
              <div className="legend-item"><div className="legend-dot" style={{ background: "var(--blue-primary)" }} />Attempted</div>
              <div className="legend-item"><div className="legend-dot" style={{ background: "var(--blue-light)" }} />Passed</div>
            </div>
          </div>
          <BarChart />
        </div>
        <div className="chart-card" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span className="chart-card-title" style={{ alignSelf: "flex-start", marginBottom: 8 }}>AI Score</span>
          <DonutChart />
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Review</span>
        <div className="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(125,160,202,0.5)" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>
                <span className="sort-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M8 15l4 4 4-4M8 9l4-4 4 4"/></svg>
                  Name
                </span>
              </th>
              <th>Program / Major</th>
              <th>Evaluation</th>
              <th>Status</th>
              <th>Override</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <div className="candidate-cell">
                    <div className="candidate-avatar" style={{ background: `linear-gradient(135deg, ${c.color}, var(--blue-light))` }}>{c.initials}</div>
                    <div>
                      <div className="candidate-name">{c.name}</div>
                      <div className="candidate-email">{c.email}</div>
                    </div>
                  </div>
                </td>
                <td><span className="major-tag">{c.major}</span></td>
                <td>
                  <button className="action-btn" onClick={() => router.push(`/evaluation?id=${c.id}&name=${encodeURIComponent(c.name)}&major=${encodeURIComponent(c.major)}&status=${encodeURIComponent(c.status)}`)}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    View Portfolio
                  </button>
                </td>
                <td><StatusBadge status={c.status} /></td>
                <td><button className="override-btn" title="Override">✏️</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
