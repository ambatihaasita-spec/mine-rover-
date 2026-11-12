import { useState, useEffect, useRef } from 'react'

export const THRESHOLDS = {
  gas:      { warning: 400, danger: 700 },
  temp:     { warning: 35,  danger: 45  },
  humidity: { warning: 80,  danger: 90  },
  battery:  { warning: 30,  danger: 15  },
}

export function getStatus(value, thresholds) {
  if (value >= thresholds.danger)  return 'danger'
  if (value >= thresholds.warning) return 'warning'
  return 'normal'
}

export const STATUS_COLORS = {
  normal:  { hex: '#22d3a0', pill: 'pill-safe',   label: 'Safe'     },
  warning: { hex: '#f59e0b', pill: 'pill-warn',   label: 'Warning'  },
  danger:  { hex: '#ef4444', pill: 'pill-danger', label: 'Critical' },
}

// Sensor identity colours — each sensor has its own brand colour
export const SENSOR_COLORS = {
  gas:      '#06b6d4',
  temp:     '#f97316',
  humidity: '#8b5cf6',
  battery:  '#10b981',
}

function clamp(v, min, max) { return Math.min(Math.max(v, min), max) }
function walk(current, step, min, max) {
  return parseFloat(clamp(current + (Math.random() - 0.5) * 2 * step, min, max).toFixed(1))
}

const INITIAL = { gas: 280, temp: 28.4, humidity: 62.0, battery: 78, voltage: 3.88 }
const MAX_HISTORY = 30

export default function useSensorData(intervalMs = 2000) {
  const [data, setData] = useState(() => ({
    gas: INITIAL.gas, temp: INITIAL.temp, humidity: INITIAL.humidity,
    battery: INITIAL.battery, voltage: INITIAL.voltage,
    isDemo: true, esp32Connected: false, loraConnected: false,
    lastUpdated: new Date(),
    history: {
      gas:      buildInitialHistory('gas'),
      temp:     buildInitialHistory('temp'),
      humidity: buildInitialHistory('humidity'),
    },
  }))

  const tickRef = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      tickRef.current += 1
      setData(prev => {
        const newGas      = walk(prev.gas,      18,  50,  900)
        const newTemp     = walk(prev.temp,      0.6, 18,  60)
        const newHumidity = walk(prev.humidity,  0.8, 30,  95)
        const newBattery  = parseFloat(clamp(prev.battery - 0.02, 0, 100).toFixed(1))
        const newVoltage  = parseFloat((2.7 + (newBattery / 100) * 1.5).toFixed(2))
        const ts    = new Date()
        const label = ts.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
        const append = (arr, val) => {
          const next = [...arr, { time: label, value: parseFloat(val) }]
          return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next
        }
        return {
          ...prev,
          gas: newGas, temp: newTemp, humidity: newHumidity,
          battery: newBattery, voltage: newVoltage, lastUpdated: ts,
          history: {
            gas:      append(prev.history.gas,      newGas),
            temp:     append(prev.history.temp,     newTemp),
            humidity: append(prev.history.humidity, newHumidity),
          },
        }
      })
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return data
}

function buildInitialHistory(key) {
  const ranges = { gas: [220, 350], temp: [26, 32], humidity: [58, 68] }
  const [min, max] = ranges[key]
  const now = Date.now()
  return Array.from({ length: MAX_HISTORY }, (_, i) => {
    const t = new Date(now - (MAX_HISTORY - i) * 2000)
    const label = t.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    return { time: label, value: parseFloat((min + Math.random() * (max - min)).toFixed(1)) }
  })
}
