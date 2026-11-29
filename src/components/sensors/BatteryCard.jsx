
import React from 'react'
import { THRESHOLDS } from '../../hooks/useSensorData'

const COLOR = '#10b981'

export default function BatteryCard({ battery, voltage, isDemo }) {
  const statusColor =
    battery <= THRESHOLDS.battery.danger ? '#ef4444' :
    battery <= THRESHOLDS.battery.warning ? '#f59e0b' : COLOR

  const statusLabel =
    battery <= THRESHOLDS.battery.danger ? 'Critical' :
    battery <= THRESHOLDS.battery.warning ? 'Low' : 'Good'

  const statusPill =
    battery <= THRESHOLDS.battery.danger ? 'pill-danger' :
    battery <= THRESHOLDS.battery.warning ? 'pill-warn' : 'pill-safe'

  const segments = Array.from(
    { length: 10 },
    (_, i) => (i + 1) * 10 <= battery
  )

  return (
    <div className="card-bat" style={{ padding: '20px 22px' }}>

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
          }}>🔋</div>

          <div>
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--primary-text)',
              marginBottom: '1px'
            }}>
              Battery
            </p>

            <p style={{
              fontSize: '0.63rem',
              color: 'var(--muted-text)'
            }}>
              LiPo · Rover power
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '5px'
        }}>
          <span className={`pill ${statusPill}`}>{statusLabel}</span>
          {isDemo && <span className="tag-demo">Demo</span>}
        </div>
      </div>

      {/* Values row */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '20px',
        marginBottom: '18px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '5px'
        }}>
          <span style={{
            fontSize: '3.4rem',
            fontWeight: 300,
            fontFamily: 'JetBrains Mono, monospace',
            color: statusColor,
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}>
            {battery.toFixed(0)}
          </span>

          <span style={{
            fontSize: '1rem',
            color: 'var(--muted-text)'
          }}>
            %
          </span>
        </div>

        <div>
          <p style={{
            fontSize: '0.6rem',
            color: 'var(--muted-text)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '2px'
          }}>
            Voltage
          </p>

          <p style={{
            fontSize: '1.1rem',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 500,
            color: 'var(--primary-text)'
          }}>
            {voltage.toFixed(2)}
            <span style={{
              fontSize: '0.72rem',
              color: 'var(--muted-text)',
              marginLeft: '2px'
            }}>
              V
            </span>
          </p>
        </div>
      </div>

      {/* Segment bar */}
      <div style={{
        display: 'flex',
        gap: '3px',
        marginBottom: '8px'
      }}>
        {segments.map((filled, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '6px',
              borderRadius: '2px',
              background: filled ? statusColor : 'var(--border-color)',
              transition: 'background 0.5s'
            }}
          />
        ))}
      </div>

      {/* Scale */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.6rem',
        color: 'var(--muted-text)'
      }}>
        <span>0%</span>
        <span style={{ color: '#f59e0b' }}>
          ⚠ {THRESHOLDS.battery.warning}%
        </span>
        <span style={{ color: '#ef4444' }}>
          ⛔ {THRESHOLDS.battery.danger}%
        </span>
        <span>100%</span>
      </div>

    </div>
  )
}
