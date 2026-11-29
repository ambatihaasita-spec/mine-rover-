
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
  const values = history
    .map(point => Number(point.value))
    .filter(Number.isFinite)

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

  const primary = 'var(--primary-text)'
  const muted = 'var(--muted-text)'
  const border = 'var(--border-color)'
  const card = 'var(--card-bg)'

  return (
    <section
      className="card"
      style={{
        padding: '20px',
        background: card,
        color: primary,
        border: `1px solid ${border}`,
        borderRadius: '14px',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '18px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{ fontSize: '22px' }}>{sensor.icon}</span>

          <div>
            <h3 style={{
              margin: 0,
              color: primary,
              fontSize: '1rem'
            }}>
              {sensor.label}
            </h3>

            <p style={{
              margin: '4px 0 0',
              color: muted,
              fontSize: '0.7rem'
            }}>
              Sensor history
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <p style={{
            margin: 0,
            fontSize: '1.5rem',
            fontWeight: 700,
            color: sensor.color,
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            {formatValue(value, sensor.unit)}
          </p>

          <span className={`pill ${statusStyle.pill}`}>
            {statusStyle.label}
          </span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: '100%', height: '230px' }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 8, right: 12, left: 0, bottom: 4 }}
            >
              <CartesianGrid
                stroke={border}
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="time"
                tick={{ fill: muted, fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: border }}
                minTickGap={35}
              />

              <YAxis
                width={55}
                tick={{ fill: muted, fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />

              <Tooltip
                contentStyle={{
                  background: card,
                  color: primary,
                  border: `1px solid ${border}`,
                  borderRadius: '9px',
                  fontSize: '12px',
                }}
                labelStyle={{ color: primary }}
                itemStyle={{ color: primary }}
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
          <p style={{
            color: muted,
            textAlign: 'center',
            paddingTop: '70px'
          }}>
            No readings available yet
          </p>
        )}
      </div>

      {/* Statistics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px',
        marginTop: '14px',
        paddingTop: '15px',
        borderTop: `1px solid ${border}`,
      }}>
        {[
          { label: 'Minimum', value: minimum },
          { label: 'Average', value: average },
          { label: 'Maximum', value: maximum },
        ].map(item => (
          <div key={item.label}>
            <p style={{
              margin: 0,
              fontSize: '0.68rem',
              color: muted
            }}>
              {item.label}
            </p>

            <p style={{
              margin: '5px 0 0',
              color: primary,
              fontSize: '0.95rem',
              fontWeight: 600,
              fontFamily: 'JetBrains Mono, monospace',
            }}>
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
      gas: (data.history?.gas || []).filter(
        point => point.timestamp >= cutoff
      ),
      temp: (data.history?.temp || []).filter(
        point => point.timestamp >= cutoff
      ),
      humidity: (data.history?.humidity || []).filter(
        point => point.timestamp >= cutoff
      ),
    }
  }, [data.history, cutoff])

  const primary = 'var(--primary-text)'
  const muted = 'var(--muted-text)'
  const border = 'var(--border-color)'
  const card = 'var(--card-bg)'

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>

      {/* Page heading */}
      <div>
        <h2 style={{
          fontSize: '1.35rem',
          fontWeight: 700,
          color: primary,
          margin: '0 0 5px'
        }}>
          Analytics
        </h2>

        <p style={{
          fontSize: '0.78rem',
          color: muted,
          margin: 0
        }}>
          Sensor readings and historical trends
        </p>
      </div>

      {/* Time filter */}
      <div
        className="card"
        style={{
          background: card,
          color: primary,
          border: `1px solid ${border}`,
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
          <p style={{
            margin: 0,
            color: primary,
            fontWeight: 600,
            fontSize: '0.85rem'
          }}>
            Time Range
          </p>

          <p style={{
            margin: '4px 0 0',
            color: muted,
            fontSize: '0.7rem'
          }}>
            Select the history you want to view
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '7px',
          flexWrap: 'wrap'
        }}>
          {TIME_FILTERS.map(filter => {
            const selected = selectedRange === filter.value

            return (
              <button
                key={filter.value}
                onClick={() => setSelectedRange(filter.value)}
                style={{
                  padding: '8px 13px',
                  borderRadius: '7px',
                  border: selected
                    ? '1px solid #0891b2'
                    : `1px solid ${border}`,
                  background: selected
                    ? 'rgba(8,145,178,0.16)'
                    : card,
                  color: selected ? '#22b8cf' : primary,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Demo notice */}
      <div style={{
        padding: '10px 13px',
        borderRadius: '8px',
        background: 'rgba(245,158,11,0.10)',
        border: '1px solid rgba(245,158,11,0.25)',
        color: '#d6a442',
        fontSize: '0.72rem',
      }}>
        Demo data active · Graphs show simulated sensor history and update every 2 seconds.
      </div>

      {/* Sensor graphs */}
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
