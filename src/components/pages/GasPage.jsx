import React from 'react'
import GasCard from '../sensors/GasCard'
import { getStatus, STATUS_COLORS, THRESHOLDS } from '../../hooks/useSensorData'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts'

const COLOR = '#06b6d4'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#1c2333', border: '1px solid #2a3347', borderRadius: '8px', padding: '8px 12px', fontSize: '0.75rem', fontFamily: 'monospace' }}>
      <p style={{ color: '#8892a4', marginBottom: '3px', fontSize: '0.65rem' }}>{label}</p>
      <p style={{ color: COLOR, fontWeight: 600 }}>{payload[0].value} ppm</p>
    </div>
  )
}

export default function GasPage({ data }) {
  const status = getStatus(data.gas, THRESHOLDS.gas)
  const sc = STATUS_COLORS[status]

  const details = [
    { label: 'Current',        value: `${Math.round(data.gas)} ppm`, color: COLOR    },
    { label: 'Status',         value: sc.label,                       color: sc.hex   },
    { label: 'Warning level',  value: `${THRESHOLDS.gas.warning} ppm`, color: '#f59e0b' },
    { label: 'Danger level',   value: `${THRESHOLDS.gas.danger} ppm`,  color: '#ef4444' },
    { label: 'Sensor',         value: 'MQ-2',                         color: '#8892a4' },
    { label: 'Target gases',   value: 'LPG · Smoke · Combustible',    color: '#8892a4' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e2e8f4', marginBottom: '4px' }}>Gas Monitor</h2>
        <p style={{ fontSize: '0.78rem', color: '#8892a4' }}>MQ-2 combustible gas and smoke detection</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <GasCard value={data.gas} isDemo={data.isDemo} />
        <div className="card" style={{ padding: '20px 22px' }}>
          <p className="section-title" style={{ marginBottom: '14px' }}>Sensor Details</p>
          {details.map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid #222b3a' }}>
              <span style={{ fontSize: '0.78rem', color: '#8892a4' }}>{item.label}</span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, fontFamily: 'monospace', color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: '20px 22px' }}>
        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f4', marginBottom: '16px' }}>Gas Level History — last 30 readings</p>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data.history.gas} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="10%" stopColor={COLOR} stopOpacity={0.35} />
                <stop offset="90%" stopColor={COLOR} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="#222b3a" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#4a5568', fontSize: 9 }} interval="preserveStartEnd" tickLine={false} axisLine={false} />
            <YAxis domain={[0, 'auto']} tick={{ fill: '#4a5568', fontSize: 9 }} tickLine={false} axisLine={false} tickCount={5} />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine y={THRESHOLDS.gas.warning} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} label={{ value: 'Warn', fill: '#f59e0b', fontSize: 10, position: 'insideTopRight' }} />
            <ReferenceLine y={THRESHOLDS.gas.danger}  stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} label={{ value: 'Danger', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
            <Area type="monotone" dataKey="value" stroke={COLOR} strokeWidth={2} fill="url(#gasGrad)" dot={false}
              activeDot={{ r: 4, fill: COLOR, stroke: '#0f1117', strokeWidth: 2 }} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
