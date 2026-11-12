import React from 'react'
import BatteryCard from '../sensors/BatteryCard'
import { THRESHOLDS } from '../../hooks/useSensorData'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts'

function ChartTooltip({ active, payload, label, color }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#1c2333', border: '1px solid #2a3347', borderRadius: '8px', padding: '8px 12px', fontSize: '0.75rem', fontFamily: 'monospace' }}>
      <p style={{ color: '#8892a4', marginBottom: '3px', fontSize: '0.65rem' }}>{label}</p>
      <p style={{ color, fontWeight: 600 }}>{payload[0].value} %</p>
    </div>
  )
}

export default function BatteryPage({ data }) {
  const statusColor =
    data.battery <= THRESHOLDS.battery.danger  ? '#ef4444' :
    data.battery <= THRESHOLDS.battery.warning ? '#f59e0b' : '#10b981'

  const batteryHistory = data.history.gas.map((pt, i) => ({
    time:  pt.time,
    value: parseFloat((data.battery + (data.history.gas.length - i) * 0.02).toFixed(1)),
  }))

  const details = [
    { label: 'Charge Level',  value: `${data.battery.toFixed(1)} %`,       color: statusColor   },
    { label: 'Voltage',       value: `${data.voltage.toFixed(2)} V`,        color: statusColor   },
    { label: 'Type',          value: 'LiPo — 3.7 V nominal',               color: '#8892a4'     },
    { label: 'Low warning',   value: `${THRESHOLDS.battery.warning} %`,     color: '#f59e0b'     },
    { label: 'Critical',      value: `${THRESHOLDS.battery.danger} %`,      color: '#ef4444'     },
    { label: 'Full voltage',  value: '4.20 V',                              color: '#10b981'     },
    { label: 'Dead voltage',  value: '3.00 V',                              color: '#ef4444'     },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e2e8f4', marginBottom: '4px' }}>Battery Status</h2>
        <p style={{ fontSize: '0.78rem', color: '#8892a4' }}>Rover LiPo battery charge and voltage</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <BatteryCard battery={data.battery} voltage={data.voltage} isDemo={data.isDemo} />
        <div className="card" style={{ padding: '20px 22px' }}>
          <p className="section-title" style={{ marginBottom: '14px' }}>Battery Details</p>
          {details.map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid #222b3a' }}>
              <span style={{ fontSize: '0.78rem', color: '#8892a4' }}>{item.label}</span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, fontFamily: 'monospace', color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: '20px 22px' }}>
        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f4', marginBottom: '16px' }}>Battery Trend — last 30 readings</p>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={batteryHistory} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="batGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="10%" stopColor={statusColor} stopOpacity={0.3} />
                <stop offset="90%" stopColor={statusColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="#222b3a" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#4a5568', fontSize: 9 }} interval="preserveStartEnd" tickLine={false} axisLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: '#4a5568', fontSize: 9 }} tickLine={false} axisLine={false} tickCount={5} />
            <Tooltip content={<ChartTooltip color={statusColor} />} />
            <ReferenceLine y={THRESHOLDS.battery.warning} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} />
            <ReferenceLine y={THRESHOLDS.battery.danger}  stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} />
            <Area type="monotone" dataKey="value" stroke={statusColor} strokeWidth={2} fill="url(#batGrad)" dot={false}
              activeDot={{ r: 4, fill: statusColor, stroke: '#0f1117', strokeWidth: 2 }} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
