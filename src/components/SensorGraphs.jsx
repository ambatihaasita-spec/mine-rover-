import React from 'react'
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts'
import { THRESHOLDS } from '../hooks/useSensorData'

function ChartTooltip({ active, payload, label, unit, color }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1c2333', border: '1px solid #2a3347', borderRadius: '8px',
      padding: '8px 12px', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace',
    }}>
      <p style={{ color: '#8892a4', marginBottom: '3px', fontSize: '0.65rem' }}>{label}</p>
      <p style={{ color, fontWeight: 600 }}>{payload[0].value} {unit}</p>
    </div>
  )
}

function GraphPanel({ title, icon, data, unit, color, warnLevel, dangerLevel, domain }) {
  return (
    <div className="card" style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            width: '28px', height: '28px', borderRadius: '7px', fontSize: '14px',
            background: `${color}20`, border: `1px solid ${color}35`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{icon}</span>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e2e8f4' }}>{title}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', fontSize: '0.6rem', color: '#4a5568' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ display: 'inline-block', width: '12px', height: '2px', background: '#f59e0b', borderRadius: '1px' }} />
            Warn
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ display: 'inline-block', width: '12px', height: '2px', background: '#ef4444', borderRadius: '1px' }} />
            Danger
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor={color} stopOpacity={0.3} />
              <stop offset="90%" stopColor={color} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="2 4" stroke="#222b3a" vertical={false} />
          <XAxis dataKey="time" tick={{ fill: '#4a5568', fontSize: 9 }} interval="preserveStartEnd" tickLine={false} axisLine={false} />
          <YAxis domain={domain} tick={{ fill: '#4a5568', fontSize: 9 }} tickLine={false} axisLine={false} tickCount={4} />
          <Tooltip content={<ChartTooltip unit={unit} color={color} />} />
          <ReferenceLine y={warnLevel}   stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} />
          <ReferenceLine y={dangerLevel} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.6} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2}
            fill={`url(#grad-${title})`} dot={false}
            activeDot={{ r: 4, fill: color, stroke: '#0f1117', strokeWidth: 2 }}
            isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function SensorGraphs({ history }) {
  return (
    <section>
      <p className="section-title">Live Graphs</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '14px' }}>
        <GraphPanel title="Gas Level"    icon="💨" data={history.gas}      unit="ppm" color="#06b6d4" warnLevel={THRESHOLDS.gas.warning}      dangerLevel={THRESHOLDS.gas.danger}      domain={[0,'auto']} />
        <GraphPanel title="Temperature"  icon="🌡" data={history.temp}     unit="°C"  color="#f97316" warnLevel={THRESHOLDS.temp.warning}     dangerLevel={THRESHOLDS.temp.danger}     domain={[15,60]}    />
        <GraphPanel title="Humidity"     icon="💧" data={history.humidity} unit="%"   color="#8b5cf6" warnLevel={THRESHOLDS.humidity.warning} dangerLevel={THRESHOLDS.humidity.danger} domain={[20,100]}   />
      </div>
    </section>
  )
}
