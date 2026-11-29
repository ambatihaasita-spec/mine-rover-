
import React from 'react'
import { getStatus, STATUS_COLORS, THRESHOLDS } from '../../hooks/useSensorData'

const COLOR = '#06b6d4'

export default function GasCard({ value, isDemo }) {
  const status = getStatus(value, THRESHOLDS.gas)
  const sc = STATUS_COLORS[status]
  const pct = Math.min((value / 900) * 100, 100)

  return (
    <div className="card-gas" style={{ padding: '20px 22px' }}>

      {/* Header row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '18px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '9px',
            background: `${COLOR}20`,
            border: `1px solid ${COLOR}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
          }}>💨</div>

          <div>
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--primary-text)',
              marginBottom: '1px'
            }}>
              Gas Level
            </p>

            <p style={{
              fontSize: '0.63rem',
              color: 'var(--muted-text)'
            }}>
              MQ-2 · LPG / Smoke
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '5px'
        }}>
          <span className={`pill ${sc.pill}`}>{sc.label}</span>
          {isDemo && <span className="tag-demo">Demo</span>}
        </div>
      </div>

      {/* Big value */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '6px',
        marginBottom: '18px'
      }}>
        <span style={{
          fontSize: '3.4rem',
          fontWeight: 300,
          fontFamily: 'JetBrains Mono, monospace',
          color: COLOR,
          lineHeight: 1,
          letterSpacing: '-0.02em'
        }}>
          {Math.round(value)}
        </span>

        <span style={{
          fontSize: '1rem',
          color: 'var(--muted-text)'
        }}>
          ppm
        </span>
      </div>

      {/* Bar */}
      <div className="bar-track" style={{ marginBottom: '8px' }}>
        <div
          className="bar-fill"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${COLOR}, ${sc.hex})`
          }}
        />
      </div>

      {/* Scale */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.6rem',
        color: 'var(--muted-text)'
      }}>
        <span>0</span>
        <span style={{ color: '#f59e0b' }}>
          ⚠ {THRESHOLDS.gas.warning}
        </span>
        <span style={{ color: '#ef4444' }}>
          ⛔ {THRESHOLDS.gas.danger}
        </span>
        <span>900 ppm</span>
      </div>

    </div>
  )
}
