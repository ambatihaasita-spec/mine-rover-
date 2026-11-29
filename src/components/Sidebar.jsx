
import React from 'react'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

const NAV = [
  { id: 'dashboard', label: 'Overview', icon: '◉', color: '#d4a84b' },
  { id: 'gas', label: 'Gas', icon: '◈', color: '#06b6d4' },
  { id: 'climate', label: 'Climate', icon: '◎', color: '#8b5cf6' },
  { id: 'camera', label: 'Camera', icon: '▣', color: '#3b82f6' },
  { id: 'battery', label: 'Battery', icon: '▤', color: '#10b981' },
  { id: 'graphs', label: 'Analytics', icon: '◫', color: '#f97316' },
]

export default function Sidebar({ active, onSelect }) {
  const handleLogout = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Logout failed:', error)
      alert('Unable to log out. Please try again.')
    }
  }

  const muted = 'var(--muted-text)'
  const primary = 'var(--primary-text)'
  const border = 'var(--border-color)'
  const surface = 'var(--sidebar-bg)'
  const hover = 'var(--app-bg)'

  return (
    <aside style={{
      width: '210px',
      minHeight: '100vh',
      flexShrink: 0,
      background: surface,
      color: primary,
      borderRight: `1px solid ${border}`,
      display: 'flex',
      flexDirection: 'column',
      transition: 'background 0.2s, color 0.2s',
    }}>

      <div style={{
        padding: '24px 20px 20px',
        borderBottom: `1px solid ${border}`,
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '4px',
        }}>
          <span style={{ fontSize: '18px' }}>⛏</span>
          <span style={{
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: primary,
          }}>
            MINE<span style={{ color: '#d4a84b' }}>ROVER</span>
          </span>
        </div>

        <p style={{
          fontSize: '0.6rem',
          letterSpacing: '0.14em',
          color: muted,
          textTransform: 'uppercase',
        }}>
          Smart Mine Monitor
        </p>
      </div>

      <nav style={{ flex: 1, padding: '12px 10px' }}>
        {NAV.map(item => {
          const isActive = active === item.id

          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                marginBottom: '3px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                background: isActive
                  ? `${item.color}15`
                  : 'transparent',
                outline: isActive
                  ? `1px solid ${item.color}50`
                  : '1px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = hover
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '7px',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive
                  ? `${item.color}20`
                  : hover,
                fontSize: '13px',
                color: isActive ? item.color : muted,
              }}>
                {item.icon}
              </span>

              <span style={{
                fontSize: '0.82rem',
                fontWeight: isActive ? 600 : 400,
                color: primary,
              }}>
                {item.label}
              </span>

              {isActive && (
                <span style={{
                  marginLeft: 'auto',
                  width: '3px',
                  height: '16px',
                  background: item.color,
                  borderRadius: '2px',
                  flexShrink: 0,
                }} />
              )}
            </button>
          )
        })}
      </nav>

      <div style={{
        padding: '12px 10px',
        borderTop: `1px solid ${border}`,
      }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 12px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#dc5555',
            fontSize: '0.82rem',
            cursor: 'pointer',
            textAlign: 'left',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background =
              'rgba(220, 85, 85, 0.12)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <span style={{ fontSize: '16px' }}>↪</span>
          Logout
        </button>

        <p style={{
          fontSize: '0.6rem',
          color: muted,
          padding: '8px 10px 0',
        }}>
          v1.0 · ESP32 ready
        </p>
      </div>
    </aside>
  )
}
