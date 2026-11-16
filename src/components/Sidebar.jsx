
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

  return (
    <aside style={{
      width: '210px',
      minHeight: '100vh',
      flexShrink: 0,
      background: '#ffffff',
      borderRight: '1px solid #e2e8f0',
      display: 'flex',
      flexDirection: 'column',
    }}>

      <div style={{
        padding: '24px 20px 20px',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '4px'
        }}>
          <span style={{ fontSize: '18px' }}>⛏</span>
          <span style={{
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#1a2234'
          }}>
            MINE<span style={{ color: '#d4a84b' }}>ROVER</span>
          </span>
        </div>

        <p style={{
          fontSize: '0.6rem',
          letterSpacing: '0.14em',
          color: '#8896aa',
          textTransform: 'uppercase'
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
                background: isActive ? `${item.color}15` : 'transparent',
                outline: isActive ? `1px solid ${item.color}50` : '1px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.background = '#f0f4f8'
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.background = 'transparent'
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
                background: isActive ? `${item.color}20` : '#f0f4f8',
                fontSize: '13px',
                color: isActive ? item.color : '#8896aa',
              }}>
                {item.icon}
              </span>

              <span style={{
                fontSize: '0.82rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#1a2234' : '#5a6578',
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
        borderTop: '1px solid #e2e8f0'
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
            e.currentTarget.style.background = '#fff1f1'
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
          color: '#c8d4e0',
          padding: '8px 10px 0'
        }}>
          v1.0 · ESP32 ready
        </p>
      </div>
    </aside>
  )
}
