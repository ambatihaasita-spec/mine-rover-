
import React, { useMemo, useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

import {
  getStatus,
  STATUS_COLORS,
  THRESHOLDS,
} from '../../hooks/useSensorData'

const TIME_FILTERS = [
  { label: '5 min', value: 5 },
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '1 hour', value: 60 },
]

const SENSOR_META = [
  {
    key: 'gas',
    label: 'Gas Level',
    unit: 'ppm',
    color: '#06b6d4',
    icon: '💨',
    threshold: THRESHOLDS.gas,
  },
  {
    key: 'temp',
    label: 'Temperature',
    unit: '°C',
    color: '#f97316',
    icon: '🌡️',
    threshold: THRESHOLDS.temp,
  },
  {
    key: 'humidity',
    label: 'Humidity',
    unit: '%',
    color: '#8b5cf6',
    icon: '💧',
    threshold: THRESHOLDS.humidity,
  },
]

function formatValue(value, unit) {
  const number = Number(value)
  return `${unit === 'ppm' ? Math.round(number) : number.toFixed(1)} ${unit}`
}

function SensorAnalyticsCard({ sensor, value, history }) {
  const values = history.map(point => Number(point.value)).filter(Number.isFinite)

  const minimum = values.length ? Math.min(...values) : 0
  const maximum = values.length ? Math.max(...values) : 0
  const average = values.length
    ? values.reduce((sum, item) => sum + item, 0) / values.length
    : 0

  const status = getStatus(Number(value), sensor.threshold)
  const statusStyle = STATUS_COLORS[status]

  const chartData = history.map(point => ({
    ...point,
    reading: Number(point.value),
  }))

  return (
    <section
      className="card"
      style={{
        padding: '20px',
        background: '#ffffff',
        border: '1px solid #e5eaf1',
        borderRadius: '14px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '22px' }}>{sensor.icon}</span>
          <div>
            <h3 style={{ margin: 0, color: '#1a2234', fontSize: '1rem' }}>
              {sensor.label}
            </h3>
            <p style={{ margin: '4px 0 0', color: '#8896aa', fontSize: '0.7rem' }}>
              Sensor history
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <p
            style={{
              margin: 0,
              fontSize: '1.5rem',
              fontWeight: 700,
              color: sensor.color,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {formatValue(value, sensor.unit)}
          </p>
          <span className={`pill ${statusStyle.pill}`}>
            {statusStyle.label}
          </span>
        </div>
      </div>

      <div style={{ width: '100%', height: '230px' }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 8, right: 12, left: 0, bottom: 4 }}
            >
              <CartesianGrid stroke="#edf1f6" strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fill: '#8896aa', fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: '#e5eaf1' }}
                minTickGap={35}
              />
              <YAxis
                width={55}
                tick={{ fill: '#8896aa', fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  border: '1px solid #e5eaf1',
                  borderRadius: '9px',
                  fontSize: '12px',
                }}
                formatter={value => [
                  formatValue(value, sensor.unit),
                  sensor.label,
                ]}
                labelFormatter={label => `Time: ${label}`}
              />
              <Line
                type="monotone"
                dataKey="reading"
                name={sensor.label}
                stroke={sensor.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p style={{ color: '#8896aa', textAlign: 'center', paddingTop: '70px' }}>
            No readings available yet
          </p>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          marginTop: '14px',
          paddingTop: '15px',
          borderTop: '1px solid #edf1f6',
        }}
      >
        {[
          { label: 'Minimum', value: minimum },
          { label: 'Average', value: average },
          { label: 'Maximum', value: maximum },
        ].map(item => (
          <div key={item.label}>
            <p style={{ margin: 0, fontSize: '0.68rem', color: '#8896aa' }}>
              {item.label}
            </p>
            <p
              style={{
                margin: '5px 0 0',
                color: '#273449',
                fontSize: '0.95rem',
                fontWeight: 600,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              {formatValue(item.value, sensor.unit)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function GraphsPage({ data }) {
  const [selectedRange, setSelectedRange] = useState(5)

  const cutoff = Date.now() - selectedRange * 60 * 1000

  const filteredHistory = useMemo(() => {
    return {
      gas: (data.history?.gas || []).filter(point => point.timestamp >= cutoff),
      temp: (data.history?.temp || []).filter(point => point.timestamp >= cutoff),
      humidity: (data.history?.humidity || []).filter(point => point.timestamp >= cutoff),
    }
  }, [data.history, cutoff])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#1a2234', margin: '0 0 5px' }}>
          Analytics
        </h2>
        <p style={{ fontSize: '0.78rem', color: '#8896aa', margin: 0 }}>
          Sensor readings and historical trends
        </p>
      </div>

      <div
        className="card"
        style={{
          background: '#ffffff',
          border: '1px solid #e5eaf1',
          borderRadius: '12px',
          padding: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <p style={{ margin: 0, color: '#273449', fontWeight: 600, fontSize: '0.85rem' }}>
            Time Range
          </p>
          <p style={{ margin: '4px 0 0', color: '#8896aa', fontSize: '0.7rem' }}>
            Select the history you want to view
          </p>
        </div>

        <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
          {TIME_FILTERS.map(filter => (
            <button
              key={filter.value}
              onClick={() => setSelectedRange(filter.value)}
              style={{
                padding: '8px 13px',
                borderRadius: '7px',
                border: selectedRange === filter.value
                  ? '1px solid #0891b2'
                  : '1px solid #e2e8f0',
                background: selectedRange === filter.value ? '#e0f7fb' : '#ffffff',
                color: selectedRange === filter.value ? '#087e98' : '#64748b',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: '10px 13px',
          borderRadius: '8px',
          background: '#fff8e8',
          border: '1px solid #f4e4bd',
          color: '#94702b',
          fontSize: '0.72rem',
        }}
      >
        Demo data active · Graphs show simulated sensor history and update every 2 seconds.
      </div>

      {SENSOR_META.map(sensor => (
        <SensorAnalyticsCard
          key={sensor.key}
          sensor={sensor}
          value={data[sensor.key]}
          history={filteredHistory[sensor.key]}
        />
      ))}
    </div>
  )
}
