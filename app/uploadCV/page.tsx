"use client";

import { useState, useRef } from "react";
import AppShell from "@/components/layout/AppShell";

type UploadedFile = {
  id: number;
  name: string;
  size: string;
  progress: number;
  done: boolean;
};

export default function UploadCVPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const [screening, setScreening] = useState(false);
  const [screeningDone, setScreeningDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const arr = Array.from(newFiles)
      .filter(f => f.type === "application/pdf" || f.name.endsWith(".pdf"))
      .map((f, i) => ({
        id: Date.now() + i,
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        progress: 0,
        done: false,
      }));
    if (arr.length === 0) return;
    setFiles(prev => [...prev, ...arr]);
    setScreeningDone(false);
    // Simulate upload progress
    arr.forEach((file) => {
      let p = 0;
      const timer = setInterval(() => {
        p += Math.random() * 20 + 10;
        if (p >= 100) {
          p = 100;
          clearInterval(timer);
          setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress: 100, done: true } : f));
        } else {
          setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress: Math.round(p) } : f));
        }
      }, 200);
    });
  };

  const removeFile = (id: number) => setFiles(prev => prev.filter(f => f.id !== id));

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleScreening = () => {
    if (files.length === 0 || !files.every(f => f.done)) return;
    setScreening(true);
    setTimeout(() => {
      setScreening(false);
      setScreeningDone(true);
    }, 2000);
  };

  const allDone = files.length > 0 && files.every(f => f.done);

  return (
    <AppShell>
      {/* Drop zone */}
      <div
        className={`upload-area${dragging ? " drag-over" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          multiple
          style={{ display: "none" }}
          onChange={e => addFiles(e.target.files)}
        />
        <div className="upload-icon-box">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        </div>
        <div>
          <div className="upload-text">Drag &amp; drop PDF files here</div>
          <div className="upload-subtext" style={{ marginTop: 4 }}>or click to browse — PDF only</div>
        </div>
      </div>

      {/* Uploaded files list */}
      {files.length > 0 && (
        <div className="files-list">
          {files.map(f => (
            <div className="file-item" key={f.id}>
              <div className="file-icon">PDF</div>
              <div className="file-info">
                <div className="file-name">{f.name}</div>
                <div className="file-size">{f.size}</div>
                {!f.done && (
                  <div className="progress-bar-wrap">
                    <div className="progress-bar-fill" style={{ width: `${f.progress}%` }} />
                  </div>
                )}
              </div>
              {f.done ? (
                <div className="file-status-ok">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              ) : (
                <span style={{ fontSize: 11, color: "rgba(125,160,202,0.6)" }}>{f.progress}%</span>
              )}
              <button className="file-remove" onClick={() => removeFile(f.id)} title="Remove">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Start screening card */}
      <div className="upload-start-card" style={{ marginTop: 16 }}>
        <div className="upload-start-btn"
          style={{ opacity: allDone ? 1 : 0.5, cursor: allDone ? "pointer" : "not-allowed" }}
          onClick={handleScreening}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        </div>

        {screening ? (
          <div style={{ textAlign: "center" }}>
            <div className="upload-text" style={{ color: "var(--blue-light)" }}>Processing CVs...</div>
            <div className="upload-subtext" style={{ marginTop: 4 }}>AI is screening your candidates</div>
            <div className="progress-bar-wrap" style={{ width: 200, marginTop: 12 }}>
              <div className="progress-bar-fill" style={{ width: "70%", animation: "none" }} />
            </div>
          </div>
        ) : screeningDone ? (
          <div style={{ textAlign: "center" }}>
            <div className="upload-text" style={{ color: "#34d399" }}>✓ Screening complete!</div>
            <div className="upload-subtext" style={{ marginTop: 4 }}>
              {files.length} CV{files.length > 1 ? "s" : ""} processed. Check Candidates page for results.
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div className="upload-text">
              {files.length === 0
                ? "Upload pdf CVs to start screening"
                : allDone
                  ? "Click the button above to start AI screening"
                  : "Waiting for uploads to complete..."}
            </div>
            {files.length === 0 && (
              <div className="upload-subtext" style={{ marginTop: 4 }}>Upload CV files in the area above first</div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
