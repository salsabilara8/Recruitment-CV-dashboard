"use client";

import { usePathname } from "next/navigation";

const pageInfo: Record<string, { greeting: string; subtitle: string }> = {
  "/dashboard": {
    greeting: "Welcome Admin",
    subtitle: "Here's your candidate insights today",
  },
  "/candidates": {
    greeting: "Candidates",
    subtitle: "Browse and manage all applicants",
  },
  "/evaluation": {
    greeting: "Evaluation",
    subtitle: "Review and score candidate assessments",
  },
  "/uploadCV": {
    greeting: "Upload CV",
    subtitle: "Import candidate resumes to the system",
  },
  "/logout": {
    greeting: "See you soon",
    subtitle: "You have been signed out",
  },
};

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="profile-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function Topbar() {
  const pathname = usePathname();

  const current = Object.entries(pageInfo).find(([key]) =>
    pathname === key || (key !== "/" && pathname.startsWith(key))
  );

  const info = current
    ? current[1]
    : { greeting: "Welcome Admin", subtitle: "Here's your candidate insights today" };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-greeting">{info.greeting}</span>
        <span className="topbar-subtitle">{info.subtitle}</span>
      </div>

      <div className="topbar-right">
        <button className="topbar-btn" title="Search">
          <SearchIcon />
        </button>

        <button className="topbar-btn" title="Notifications">
          <BellIcon />
          <span className="notif-dot" />
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">SA</div>
          <span className="profile-name">Salsa</span>
          <ChevronIcon />
        </div>
      </div>
    </header>
  );
}
