"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import AppShell from "@/components/layout/AppShell";

const AI_SCORES: Record<string, { overall: number; technical: number; communication: number; problemSolving: number; experience: number; summary: string }> = {
  default: { overall: 72, technical: 80, communication: 65, problemSolving: 75, experience: 60, summary: "Kandidat menunjukkan kemampuan teknis yang solid dengan pengalaman yang relevan. Perlu evaluasi lebih lanjut pada aspek komunikasi." },
  "1": { overall: 88, technical: 90, communication: 85, problemSolving: 88, experience: 82, summary: "Kandidat sangat kuat di bidang teknis. Pengalaman proyek dan kemampuan komunikasi di atas rata-rata. Direkomendasikan untuk lanjut." },
  "2": { overall: 65, technical: 70, communication: 60, problemSolving: 68, experience: 55, summary: "Kandidat memiliki dasar yang cukup namun perlu pengembangan lebih lanjut. Disarankan evaluasi mendalam sebelum keputusan final." },
  "3": { overall: 85, technical: 88, communication: 78, problemSolving: 82, experience: 80, summary: "Profil teknis yang kuat dengan pengalaman industri yang baik. Layak dipertimbangkan untuk tahap selanjutnya." },
  "4": { overall: 55, technical: 60, communication: 50, problemSolving: 55, experience: 45, summary: "Kandidat masih dalam tahap berkembang. Potensi ada namun belum memenuhi standar minimum untuk posisi ini." },
  "5": { overall: 90, technical: 92, communication: 88, problemSolving: 91, experience: 85, summary: "Salah satu kandidat terkuat. Semua aspek di atas ekspektasi. Sangat direkomendasikan." },
};

function ScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 80 ? "#34d399" : value >= 60 ? "#7DA0CA" : "#f87171";
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: "rgba(193,232,255,0.75)" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color }}>{value}</span>
      </div>
      <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, borderRadius: 99, background: `linear-gradient(90deg, ${color}88, ${color})`, transition: "width 1s ease" }} />
      </div>
    </div>
  );
}

function EvaluationContent() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id") || "default";
  const name = params.get("name") || "Kandidat";
  const major = params.get("major") || "-";
  const status = params.get("status") || "Need Evaluation";

  const score = AI_SCORES[id] || AI_SCORES["default"];

  const overallColor = score.overall >= 80 ? "#34d399" : score.overall >= 60 ? "#7DA0CA" : "#f87171";
  const statusCls = status === "Passed" ? "status-passed" : status === "Attempted" ? "status-attempted" : "status-need-eval";

  return (
    <AppShell>
      {/* Back button */}
      <button
        onClick={() => router.push("/candidates")}
        style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", color: "rgba(193,232,255,0.6)", cursor: "pointer", fontSize: 13, marginBottom: 24, padding: 0 }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        Kembali ke Candidates
      </button>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #5483B3, #7DA0CA)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#fff" }}>
          {name.split(" ").map((n: string) => n[0]).slice(0, 2).join("")}
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>{name}</div>
          <div style={{ fontSize: 13, color: "rgba(193,232,255,0.6)", marginTop: 2 }}>{major}</div>
        </div>
        <span className={`status-badge ${statusCls}`} style={{ marginLeft: "auto" }}>{status}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* AI Score Card */}
        <div className="stat-card" style={{ flexDirection: "column", gap: 16, padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(193,232,255,0.75)", letterSpacing: 1, textTransform: "uppercase" }}>AI Score</span>
            <div style={{ fontSize: 32, fontWeight: 800, color: overallColor }}>{score.overall}</div>
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
          <ScoreBar label="Technical Skills" value={score.technical} />
          <ScoreBar label="Communication" value={score.communication} />
          <ScoreBar label="Problem Solving" value={score.problemSolving} />
          <ScoreBar label="Experience" value={score.experience} />
          <div style={{ marginTop: 4, padding: 12, borderRadius: 10, background: "rgba(255,255,255,0.04)", fontSize: 13, color: "rgba(193,232,255,0.7)", lineHeight: 1.6 }}>
            💬 {score.summary}
          </div>
        </div>

        {/* CV & Portfolio Card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="stat-card" style={{ flexDirection: "column", gap: 12, padding: 20 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(193,232,255,0.75)", letterSpacing: 1, textTransform: "uppercase" }}>CV / Resume</span>
            <div style={{ borderRadius: 10, background: "rgba(255,255,255,0.04)", padding: 20, textAlign: "center" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(125,160,202,0.5)" strokeWidth="1.5" strokeLinecap="round" style={{ marginBottom: 8 }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              <div style={{ fontSize: 12, color: "rgba(193,232,255,0.4)", marginBottom: 12 }}>CV akan muncul setelah upload di halaman Upload CV</div>
              <button className="action-btn" style={{ margin: "0 auto" }} onClick={() => router.push("/uploadCV")}>
                Upload CV
              </button>
            </div>
          </div>

          <div className="stat-card" style={{ flexDirection: "column", gap: 12, padding: 20 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(193,232,255,0.75)", letterSpacing: 1, textTransform: "uppercase" }}>Portfolio</span>
            <div style={{ borderRadius: 10, background: "rgba(255,255,255,0.04)", padding: 20, textAlign: "center" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(125,160,202,0.5)" strokeWidth="1.5" strokeLinecap="round" style={{ marginBottom: 8 }}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              <div style={{ fontSize: 12, color: "rgba(193,232,255,0.4)", marginBottom: 12 }}>Link portfolio belum tersedia</div>
              <input
                placeholder="Paste URL portfolio..."
                style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(125,160,202,0.2)", borderRadius: 8, padding: "8px 12px", color: "#fff", fontSize: 12, outline: "none" }}
              />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function EvaluationPage() {
  return (
    <Suspense fallback={<AppShell><div style={{ color: "rgba(193,232,255,0.5)", padding: 40, textAlign: "center" }}>Loading...</div></AppShell>}>
      <EvaluationContent />
    </Suspense>
  );
}