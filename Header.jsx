import React from 'react'

export default function Header({ lastUpdated, isDemo }) {
  const timeStr = lastUpdated
    ? lastUpdated.toLocaleTimeString('en-US', { hour12: false })
    : '--:--:--'
  const dateStr = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px', height: '56px', flexShrink: 0,
      background: '#ffffff', borderBottom: '1px solid #e2e8f0',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <h1 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a2234', letterSpacing: '0.01em' }}>
          Mine Safety{' '}
          <span style={{ color: '#d4a84b' }}>Dashboard</span>
        </h1>
        {isDemo && <span className="tag-demo">⚡ Demo Data</span>}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
          padding: '4px 12px', borderRadius: '999px',
        }}>
          <span className="dot-live" style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: '#10b981', display: 'inline-block', flexShrink: 0,
          }} />
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.08em', color: '#059669' }}>
            ONLINE
          </span>
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: '#5a6578' }}>
          {timeStr}
        </span>
        <span style={{ fontSize: '0.72rem', color: '#8896aa' }}>{dateStr}</span>
      </div>
    </header>
  )
}
