
import { useState, useEffect, useRef } from 'react'

export const THRESHOLDS = {
  gas:      { warning: 400, danger: 700 },
  temp:     { warning: 35, danger: 45 },
  humidity: { warning: 80, danger: 90 },
  battery:  { warning: 30, danger: 15 },
}

export function getStatus(value, thresholds) {
  if (value >= thresholds.danger) return 'danger'
  if (value >= thresholds.warning) return 'warning'
  return 'normal'
}

export const STATUS_COLORS = {
  normal:  { hex: '#22d3a0', pill: 'pill-safe', label: 'Safe' },
  warning: { hex: '#f59e0b', pill: 'pill-warn', label: 'Warning' },
  danger:  { hex: '#ef4444', pill: 'pill-danger', label: 'Critical' },
}

export const SENSOR_COLORS = {
  gas: '#06b6d4',
  temp: '#f97316',
  humidity: '#8b5cf6',
  battery: '#10b981',
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max)
}

function walk(current, step, min, max) {
  return parseFloat(
    clamp(current + (Math.random() - 0.5) * 2 * step, min, max).toFixed(1)
  )
}

const INITIAL = {
  gas: 280,
  temp: 28.4,
  humidity: 62,
  battery: 78,
  voltage: 3.88,
}

// 60 minutes of history at 2-second intervals
const MAX_HISTORY = 1800

function buildInitialHistory(key) {
  const ranges = {
    gas: [220, 350],
    temp: [26, 32],
    humidity: [58, 68],
    battery: [76, 80],
  }

  const [min, max] = ranges[key]
  const now = Date.now()

  return Array.from({ length: MAX_HISTORY }, (_, i) => {
    const timestamp = now - (MAX_HISTORY - i) * 2000
    const date = new Date(timestamp)

    return {
      timestamp,
      time: date.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      value: parseFloat(
        (min + Math.random() * (max - min)).toFixed(1)
      ),
    }
  })
}

export default function useSensorData(intervalMs = 2000) {
  const [data, setData] = useState(() => ({
    ...INITIAL,
    isDemo: true,
    esp32Connected: false,
    loraConnected: false,
    lastUpdated: new Date(),
    history: {
      gas: buildInitialHistory('gas'),
      temp: buildInitialHistory('temp'),
      humidity: buildInitialHistory('humidity'),
      battery: buildInitialHistory('battery'),
    },
  }))

  const tickRef = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      tickRef.current += 1

      setData(prev => {
        const newGas = walk(prev.gas, 18, 50, 900)
        const newTemp = walk(prev.temp, 0.6, 18, 60)
        const newHumidity = walk(prev.humidity, 0.8, 30, 95)
        const newBattery = parseFloat(
          clamp(prev.battery - 0.02, 0, 100).toFixed(1)
        )
        const newVoltage = parseFloat(
          (2.7 + (newBattery / 100) * 1.5).toFixed(2)
        )

        const timestamp = Date.now()
        const date = new Date(timestamp)

        const label = date.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })

        const append = (arr, value) => {
          const next = [
            ...arr,
            { timestamp, time: label, value: parseFloat(value) },
          ]

          return next.length > MAX_HISTORY
            ? next.slice(next.length - MAX_HISTORY)
            : next
        }

        return {
          ...prev,
          gas: newGas,
          temp: newTemp,
          humidity: newHumidity,
          battery: newBattery,
          voltage: newVoltage,
          lastUpdated: date,
          history: {
            gas: append(prev.history.gas, newGas),
            temp: append(prev.history.temp, newTemp),
            humidity: append(prev.history.humidity, newHumidity),
            battery: append(prev.history.battery, newBattery),
          },
        }
      })
    }, intervalMs)

    return () => clearInterval(id)
  }, [intervalMs])

  return data
}
