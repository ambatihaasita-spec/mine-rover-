
import React from "react";

export default function Header({
  lastUpdated,
  isDemo,
  darkMode,
  onToggleDarkMode
}) {
  const timeStr = lastUpdated
    ? lastUpdated.toLocaleTimeString("en-US", { hour12: false })
    : "--:--:--";

  const dateStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  return (
    <header className="dashboard-header">

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "14px"
      }}>
        <h1 style={{
          fontSize: "0.95rem",
          fontWeight: 600,
          color: "var(--primary-text)"
        }}>
          Mine Safety{" "}
          <span style={{ color: "#d4a84b" }}>
            Dashboard
          </span>
        </h1>

        {isDemo && (
          <span className="tag-demo">
            ⚡ Demo Data
          </span>
        )}
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "18px"
      }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          background: "rgba(16,185,129,0.1)",
          border: "1px solid rgba(16,185,129,0.25)",
          padding: "4px 12px",
          borderRadius: "999px"
        }}>
          <span className="dot-live" style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#10b981"
          }} />

          <span style={{
            fontSize: "0.68rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#059669"
          }}>
            ONLINE
          </span>
        </div>

        <span className="header-time">
          {timeStr}
        </span>

        <span className="header-date">
          {dateStr}
        </span>

        {/* Dark / Light mode toggle */}
        <button
          type="button"
          onClick={onToggleDarkMode}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-pressed={darkMode}
          className="theme-toggle"
        >
          <span style={{ fontSize: "17px" }}>
            {darkMode ? "☀️" : "🌙"}
          </span>

          <span>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </span>
        </button>

      </div>
    </header>
  );
}
