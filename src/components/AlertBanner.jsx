import React, { useState } from 'react'
import { getStatus, THRESHOLDS } from '../hooks/useSensorData'

export default function AlertBanner({ gas, temp, humidity }) {
  const [dismissed, setDismissed] = useState([])
  const alerts = []

  const gs = getStatus(gas, THRESHOLDS.gas)
  if (gs === 'danger')       alerts.push({ id: 'gas-d', level: 'danger',  msg: `🔴 Gas Critical — ${Math.round(gas)} ppm. Evacuate immediately!` })
  else if (gs === 'warning') alerts.push({ id: 'gas-w', level: 'warning', msg: `🟡 Gas Elevated — ${Math.round(gas)} ppm. Check ventilation.` })

  const ts = getStatus(temp, THRESHOLDS.temp)
  if (ts === 'danger')       alerts.push({ id: 'tmp-d', level: 'danger',  msg: `🔴 Temperature Critical — ${temp.toFixed(1)} °C. Cooling required!` })
  else if (ts === 'warning') alerts.push({ id: 'tmp-w', level: 'warning', msg: `🟡 High Temperature — ${temp.toFixed(1)} °C. Monitor closely.` })

  const hs = getStatus(humidity, THRESHOLDS.humidity)
  if (hs === 'danger')       alerts.push({ id: 'hum-d', level: 'danger',  msg: `🔴 Humidity Critical — ${humidity.toFixed(1)} %.` })
  else if (hs === 'warning') alerts.push({ id: 'hum-w', level: 'warning', msg: `🟡 High Humidity — ${humidity.toFixed(1)} %. Moisture risk.` })

  const visible = alerts.filter(a => !dismissed.includes(a.id))
  if (!visible.length) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {visible.map(alert => (
        <div key={alert.id}
          className={alert.level === 'danger' ? 'alert-danger' : 'alert-warning'}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px', fontSize: '0.82rem', fontWeight: 500 }}>
          <span>{alert.msg}</span>
          <button
            onClick={() => setDismissed(d => [...d, alert.id])}
            style={{ marginLeft: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.5, fontSize: '16px', lineHeight: 1, padding: '0 4px' }}
            aria-label="Dismiss">✕</button>
        </div>
      ))}
    </div>
  )
}
