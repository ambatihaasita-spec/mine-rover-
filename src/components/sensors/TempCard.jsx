
import React from 'react'
import { getStatus, STATUS_COLORS, THRESHOLDS } from '../../hooks/useSensorData'

const COLOR = '#f97316'

export default function TempCard({ value, isDemo }) {
  const status = getStatus(value, THRESHOLDS.temp)
  const sc = STATUS_COLORS[status]
  const pct = Math.min(((value - 18) / (60 - 18)) * 100, 100)

  return (
    <div className="card-temp" style={{ padding: '20px 22px' }}>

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
          }}>🌡</div>

          <div>
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--primary-text)',
              marginBottom: '1px'
            }}>
              Temperature
            </p>

            <p style={{
              fontSize: '0.63rem',
              color: 'var(--muted-text)'
            }}>
              BME280 · Ambient air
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
          {value.toFixed(1)}
        </span>

        <span style={{
          fontSize: '1rem',
          color: 'var(--muted-text)'
        }}>
          °C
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
        <span>18°C</span>
        <span style={{ color: '#f59e0b' }}>
          ⚠ {THRESHOLDS.temp.warning}°
        </span>
        <span style={{ color: '#ef4444' }}>
          ⛔ {THRESHOLDS.temp.danger}°
        </span>
        <span>60°C</span>
      </div>

    </div>
  )
}
