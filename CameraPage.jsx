import React from 'react'
import CameraFeed from '../CameraFeed'
import ConnectionStatus from '../ConnectionStatus'

const STEPS = [
  'Flash the ESP32-CAM with the CameraWebServer sketch in Arduino IDE.',
  'Connect the ESP32-CAM to your WiFi network.',
  'Note the IP address printed on the Serial Monitor (e.g. 192.168.1.42).',
  'Open src/components/CameraFeed.jsx and set ESP32_CAM_URL to http://<IP>/stream',
  'Save the file — the live feed will appear automatically.',
]

export default function CameraPage({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#e2e8f4', marginBottom: '4px' }}>Camera Feed</h2>
        <p style={{ fontSize: '0.78rem', color: '#8892a4' }}>ESP32-CAM live video stream from the rover</p>
      </div>

      <CameraFeed esp32Connected={data.esp32Connected} />

      <ConnectionStatus esp32Connected={data.esp32Connected} loraConnected={data.loraConnected} isDemo={data.isDemo} />

      {/* Setup guide */}
      <div className="card" style={{ padding: '20px 22px' }}>
        <p className="section-title" style={{ marginBottom: '16px' }}>How to Connect ESP32-CAM</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {STEPS.map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{
                width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.68rem', fontWeight: 700, color: '#3b82f6',
              }}>{i + 1}</span>
              <p style={{ fontSize: '0.78rem', color: '#8892a4', lineHeight: 1.6, paddingTop: '3px' }}>{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
