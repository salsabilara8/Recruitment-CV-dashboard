"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { useRouter } from "next/navigation";

const ALL_CANDIDATES = [
  { id: 1, name: "Dhimas Adit", email: "dhimas@gmail.com", major: "Teknik Informatika", status: "Passed", initials: "DA", color: "#5483B3" },
  { id: 2, name: "Sari Dewi", email: "sari@gmail.com", major: "Sistem Informasi", status: "Need Evaluation", initials: "SD", color: "#7DA0CA" },
  { id: 3, name: "Budi Santoso", email: "budi@gmail.com", major: "Teknik Elektro", status: "Passed", initials: "BS", color: "#5483B3" },
  { id: 4, name: "Rina Kusuma", email: "rina@gmail.com", major: "Teknik Informatika", status: "Attempted", initials: "RK", color: "#052659" },
  { id: 5, name: "Agus Pratama", email: "agus@gmail.com", major: "Ilmu Komputer", status: "Passed", initials: "AP", color: "#7DA0CA" },
  { id: 6, name: "Lestari Wulan", email: "lestari@gmail.com", major: "Teknik Telekomunikasi", status: "Attempted", initials: "LW", color: "#5483B3" },
  { id: 7, name: "Fajar Nugroho", email: "fajar@gmail.com", major: "Sistem Komputer", status: "Passed", initials: "FN", color: "#7DA0CA" },
  { id: 8, name: "Maya Indah", email: "maya@gmail.com", major: "Teknik Informatika", status: "Need Evaluation", initials: "MI", color: "#5483B3" },
  { id: 9, name: "Reza Firmansyah", email: "reza@gmail.com", major: "Ilmu Komputer", status: "Attempted", initials: "RF", color: "#052659" },
  { id: 10, name: "Anisa Putri", email: "anisa@gmail.com", major: "Sistem Informasi", status: "Passed", initials: "AP", color: "#7DA0CA" },
];

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Passed" ? "status-badge status-passed" :
    status === "Attempted" ? "status-badge status-attempted" :
    "status-badge status-need-eval";
  return <span className={cls}>{status}</span>;
}

type OverrideTarget = { id: number; name: string } | null;

export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const [overrideTarget, setOverrideTarget] = useState<OverrideTarget>(null);
  const [overrideStatus, setOverrideStatus] = useState("Passed");
  const [overrideNote, setOverrideNote] = useState("");
  const [candidates, setCandidates] = useState(ALL_CANDIDATES);
  const router = useRouter(); 

  const filtered = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.major.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );

  const handleOverrideSave = () => {
    if (!overrideTarget) return;
    setCandidates(prev =>
      prev.map(c => c.id === overrideTarget.id ? { ...c, status: overrideStatus } : c)
    );
    setOverrideTarget(null);
    setOverrideNote("");
  };

  const passed = candidates.filter(c => c.status === "Passed").length;
  const attempted = candidates.filter(c => c.status === "Attempted").length;
  const needEval = candidates.filter(c => c.status === "Need Evaluation").length;

  return (
    <AppShell>
      {/* Top stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { num: candidates.length, label: "Applicant candidates", sub: "April 2026" },
          { num: passed, label: "Applicant Passed", sub: "April 2026" },
          { num: attempted, label: "Applicant Attempted", sub: "April 2026" },
          { num: needEval, label: "Applicant Override", sub: "April 2026" },
        ].map((s) => (
          <div className="stat-card" key={s.label} style={{ flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div className="stat-number">{s.num}</div>
              <div className="stat-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="13" y2="15"/></svg>
              </div>
            </div>
            <div className="stat-label" style={{ fontSize: 13, color: "rgba(193,232,255,0.75)" }}>{s.label}</div>
            <div className="stat-date">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Table section */}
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
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                     Lihat Portfolio
                  </button>
                </td>
                <td><StatusBadge status={c.status} /></td>
                <td>
                  <button
                    className="override-btn"
                    title="Override status"
                    onClick={() => { setOverrideTarget({ id: c.id, name: c.name }); setOverrideStatus(c.status); }}
                  >
                    ✏️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Override Modal */}
      {overrideTarget && (
        <div className="modal-overlay" onClick={() => setOverrideTarget(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Override Status</div>
            <div className="modal-sub">Manually set status for <strong style={{ color: "var(--blue-light)" }}>{overrideTarget.name}</strong></div>

            <div className="modal-field">
              <label className="modal-label">New Status</label>
              <select
                className="modal-select"
                value={overrideStatus}
                onChange={e => setOverrideStatus(e.target.value)}
              >
                <option value="Passed">Passed</option>
                <option value="Attempted">Attempted</option>
                <option value="Need Evaluation">Need Evaluation</option>
              </select>
            </div>

            <div className="modal-field">
              <label className="modal-label">Reason / Note</label>
              <textarea
                className="modal-textarea"
                placeholder="Optional reason for override..."
                value={overrideNote}
                onChange={e => setOverrideNote(e.target.value)}
              />
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setOverrideTarget(null)}>Cancel</button>
              <button className="primary-btn" onClick={handleOverrideSave}>Save Override</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
