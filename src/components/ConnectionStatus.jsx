import React from 'react'

function StatusRow({ label, icon, connected, detail }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '10px 14px', borderRadius: '8px', marginBottom: '6px',
      background: connected ? 'rgba(34,211,160,0.07)' : 'rgba(255,255,255,0.03)',
      border: `1px solid ${connected ? 'rgba(34,211,160,0.2)' : '#2a3347'}`,
    }}>
      <span style={{ fontSize: '16px' }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 500, color: connected ? '#e2e8f4' : '#8892a4', marginBottom: '1px' }}>
          {label}
        </p>
        <p style={{ fontSize: '0.63rem', color: '#4a5568' }}>{detail}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span className={connected ? 'dot-live' : ''} style={{
          width: '7px', height: '7px', borderRadius: '50%', flexShrink: 0,
          background: connected ? '#22d3a0' : '#2a3347',
        }} />
        <span style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.08em', color: connected ? '#22d3a0' : '#4a5568' }}>
          {connected ? 'Online' : 'Offline'}
        </span>
      </div>
    </div>
  )
}

export default function ConnectionStatus({ esp32Connected, loraConnected, isDemo }) {
  return (
    <div className="card" style={{ padding: '18px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <p className="section-title" style={{ margin: 0 }}>Connectivity</p>
        {isDemo && <span className="tag-demo">Demo</span>}
      </div>
      <StatusRow label="ESP32 Main"  icon="📡" connected={esp32Connected} detail={esp32Connected ? 'Receiving sensor data' : 'Demo mode active'} />
      <StatusRow label="LoRa Radio"  icon="📻" connected={loraConnected}  detail={loraConnected  ? 'Long-range link active' : 'Module not detected'} />
      <StatusRow label="ESP32-CAM"   icon="📷" connected={false}          detail="Set IP in CameraFeed.jsx" />

      {isDemo && (
        <div style={{
          marginTop: '12px', padding: '10px 14px', borderRadius: '8px', fontSize: '0.68rem', lineHeight: 1.6, color: '#8892a4',
          background: 'rgba(212,168,75,0.07)', border: '1px solid rgba(212,168,75,0.2)',
        }}>
          <span style={{ color: '#d4a84b', fontWeight: 600 }}>Demo mode:</span>{' '}
          Replace <code style={{ color: '#e2e8f4', fontFamily: 'monospace' }}>useSensorData.js</code> with a live WebSocket or REST feed to display real sensor data.
        </div>
      )}
    </div>
  )
}
