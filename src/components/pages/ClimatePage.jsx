import React from 'react'
import TempCard from '../sensors/TempCard'
import HumidityCard from '../sensors/HumidityCard'
import { THRESHOLDS } from '../../hooks/useSensorData'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts'

const TEMP_COLOR = '#f97316'
const HUM_COLOR  = '#8b5cf6'

function ChartTooltip({ active, payload, label, unit, color }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#1c2333', border: '1px solid #2a3347', borderRadius: '8px', padding: '8px 12px', fontSize: '0.75rem', fontFamily: 'monospace' }}>
      <p style={{ color: '#8892a4', marginBottom: '3px', fontSize: '0.65rem' }}>{label}</p>
      <p style={{ color, fontWeight: 600 }}>{payload[0].value} {unit}</p>
    </div>
  )
}

export default function ClimatePage({ data }) {
  const stats = [
    { label: 'Temperature', value: `${data.temp.toFixed(1)} °C`,    color: TEMP_COLOR },
    { label: 'Humidity',    value: `${data.humidity.toFixed(1)} %`, color: HUM_COLOR  },
    { label: 'Temp warn',   value: `${THRESHOLDS.temp.warning} °C`, color: '#f59e0b'  },
    { label: 'Hum warn',    value: `${THRESHOLDS.humidity.warning} %`, color: '#f59e0b' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e2e8f4', marginBottom: '4px' }}>Climate Monitor</h2>
        <p style={{ fontSize: '0.78rem', color: '#8892a4' }}>BME280 temperature and humidity readings</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <TempCard     value={data.temp}     isDemo={data.isDemo} />
        <HumidityCard value={data.humidity} isDemo={data.isDemo} />
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
        {stats.map(s => (
          <div key={s.label} className="card" style={{ padding: '14px 16px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.62rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>{s.label}</p>
            <p style={{ fontSize: '1.4rem', fontWeight: 600, fontFamily: 'JetBrains Mono, monospace', color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        {/* Temp chart */}
        <div className="card" style={{ padding: '18px 20px' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f4', marginBottom: '14px' }}>Temperature History</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data.history.temp} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tmpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor={TEMP_COLOR} stopOpacity={0.3} />
                  <stop offset="90%" stopColor={TEMP_COLOR} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#222b3a" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: '#4a5568', fontSize: 9 }} interval="preserveStartEnd" tickLine={false} axisLine={false} />
              <YAxis domain={[15, 60]} tick={{ fill: '#4a5568', fontSize: 9 }} tickLine={false} axisLine={false} tickCount={4} />
              <Tooltip content={<ChartTooltip unit="°C" color={TEMP_COLOR} />} />
              <ReferenceLine y={THRESHOLDS.temp.warning} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.5} />
              <ReferenceLine y={THRESHOLDS.temp.danger}  stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.5} />
              <Area type="monotone" dataKey="value" stroke={TEMP_COLOR} strokeWidth={2} fill="url(#tmpGrad)" dot={false}
                activeDot={{ r: 4, fill: TEMP_COLOR, stroke: '#0f1117', strokeWidth: 2 }} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Humidity chart */}
        <div className="card" style={{ padding: '18px 20px' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f4', marginBottom: '14px' }}>Humidity History</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data.history.humidity} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor={HUM_COLOR} stopOpacity={0.3} />
                  <stop offset="90%" stopColor={HUM_COLOR} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#222b3a" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: '#4a5568', fontSize: 9 }} interval="preserveStartEnd" tickLine={false} axisLine={false} />
              <YAxis domain={[20, 100]} tick={{ fill: '#4a5568', fontSize: 9 }} tickLine={false} axisLine={false} tickCount={4} />
              <Tooltip content={<ChartTooltip unit="%" color={HUM_COLOR} />} />
              <ReferenceLine y={THRESHOLDS.humidity.warning} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.5} />
              <ReferenceLine y={THRESHOLDS.humidity.danger}  stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1} strokeOpacity={0.5} />
              <Area type="monotone" dataKey="value" stroke={HUM_COLOR} strokeWidth={2} fill="url(#humGrad)" dot={false}
                activeDot={{ r: 4, fill: HUM_COLOR, stroke: '#0f1117', strokeWidth: 2 }} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
