import React from 'react'
import SensorGraphs from '../SensorGraphs'
import { getStatus, STATUS_COLORS, THRESHOLDS } from '../../hooks/useSensorData'

const SENSOR_META = [
  { key: 'gas',  label: 'Gas Level',    unit: 'ppm', color: '#06b6d4', icon: '💨' },
  { key: 'temp', label: 'Temperature',  unit: '°C',  color: '#f97316', icon: '🌡' },
  { key: 'hum',  label: 'Humidity',     unit: '%',   color: '#8b5cf6', icon: '💧' },
]

export default function GraphsPage({ data }) {
  const readings = [
    { ...SENSOR_META[0], value: Math.round(data.gas),         status: getStatus(data.gas,      THRESHOLDS.gas)      },
    { ...SENSOR_META[1], value: data.temp.toFixed(1),         status: getStatus(data.temp,     THRESHOLDS.temp)     },
    { ...SENSOR_META[2], value: data.humidity.toFixed(1),     status: getStatus(data.humidity, THRESHOLDS.humidity) },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e2e8f4', marginBottom: '4px' }}>Live Graphs</h2>
        <p style={{ fontSize: '0.78rem', color: '#8892a4' }}>Real-time sensor history — updates every 2 seconds</p>
      </div>

      {/* Current reading tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '14px' }}>
        {readings.map(r => {
          const sc = STATUS_COLORS[r.status]
          return (
            <div key={r.label} className="card" style={{ padding: '18px 20px', borderTop: `2px solid ${r.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px' }}>{r.icon}</span>
                <p style={{ fontSize: '0.72rem', color: '#8892a4' }}>{r.label}</p>
              </div>
              <p style={{ fontSize: '2.2rem', fontWeight: 300, fontFamily: 'JetBrains Mono, monospace', color: r.color, lineHeight: 1, marginBottom: '6px' }}>
                {r.value}
                <span style={{ fontSize: '0.9rem', color: '#8892a4', marginLeft: '5px' }}>{r.unit}</span>
              </p>
              <span className={`pill ${sc.pill}`}>{sc.label}</span>
            </div>
          )
        })}
      </div>

      <SensorGraphs history={data.history} />
    </div>
  )
}
