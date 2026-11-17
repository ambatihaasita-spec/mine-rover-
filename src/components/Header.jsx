
import React from 'react';

export default function Header({
  lastUpdated,
  isDemo,
  darkMode,
  onToggleDarkMode
}) {
  const timeStr = lastUpdated
    ? lastUpdated.toLocaleTimeString('en-US', { hour12: false })
    : '--:--:--';

  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const bg = darkMode ? '#111827' : '#ffffff';
  const text = darkMode ? '#f1f5f9' : '#1a2234';
  const muted = darkMode ? '#94a3b8' : '#5a6578';
  const border = darkMode ? '#334155' : '#e2e8f0';

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      height: '56px',
      flexShrink: 0,
      background: bg,
      borderBottom: `1px solid ${border}`,
      transition: 'background 0.25s ease, color 0.25s ease'
    }}>

      {/* Left */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px'
      }}>
        <h1 style={{
          fontSize: '0.95rem',
          fontWeight: 600,
          color: text,
          letterSpacing: '0.01em'
        }}>
          Mine Safety{' '}
          <span style={{ color: '#d4a84b' }}>
            Dashboard
          </span>
        </h1>

        {isDemo && (
          <span className="tag-demo">⚡ Demo Data</span>
        )}
      </div>

      {/* Right */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '18px'
      }}>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          background: 'rgba(16,185,129,0.1)',
          border: '1px solid rgba(16,185,129,0.25)',
          padding: '4px 12px',
          borderRadius: '999px'
        }}>
          <span className="dot-live" style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#10b981',
            display: 'inline-block'
          }} />

          <span style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: '#059669'
          }}>
            ONLINE
          </span>
        </div>

        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.78rem',
          color: muted
        }}>
          {timeStr}
        </span>

        <span style={{
          fontSize: '0.72rem',
          color: muted
        }}>
          {dateStr}
        </span>

        {/* Theme Toggle */}
        <button
          onClick={onToggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '7px',
            padding: '8px 12px',
            borderRadius: '10px',
            border: `1px solid ${border}`,
            background: darkMode ? '#263449' : '#f1f5f9',
            color: text,
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 600,
            transition: 'all 0.2s ease'
          }}
        >
          <span style={{ fontSize: '17px' }}>
            {darkMode ? '☀️' : '🌙'}
          </span>

          <span>
            {darkMode ? 'Light' : 'Dark'}
          </span>
        </button>

      </div>
    </header>
  );
}
