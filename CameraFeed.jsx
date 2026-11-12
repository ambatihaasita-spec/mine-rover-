import React, { useState } from 'react'

const ESP32_CAM_URL = null  // e.g. 'http://192.168.1.42/stream'

export default function CameraFeed({ esp32Connected }) {
  const [streamError, setStreamError] = useState(false)
  const live = esp32Connected && ESP32_CAM_URL && !streamError

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Title bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 18px', borderBottom: '1px solid #2a3347',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            width: '30px', height: '30px', borderRadius: '7px', fontSize: '15px',
            background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>📷</span>
          <div>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f4' }}>ESP32-CAM</p>
            <p style={{ fontSize: '0.62rem', color: '#4a5568' }}>Live rover feed</p>
          </div>
          {!live && <span className="tag-demo" style={{ marginLeft: '6px' }}>Offline</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.68rem' }}>
          {live ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#22d3a0' }}>
              <span className="dot-live" style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22d3a0', display: 'inline-block' }} />
              Streaming
            </span>
          ) : (
            <span style={{ color: '#4a5568' }}>Not connected</span>
          )}
          <span style={{ color: '#2a3347', fontFamily: 'monospace', fontSize: '0.62rem' }}>1920×1080 · MJPEG</span>
        </div>
      </div>

      {/* Feed */}
      <div style={{ position: 'relative', background: '#0c1018', aspectRatio: '16/9' }}>
        {live ? (
          <img src={ESP32_CAM_URL} alt="Live feed"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={() => setStreamError(true)} />
        ) : (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px',
          }}>
            {/* Decorative corner marks */}
            {[
              { top: 16, left: 16,   borderTop: '1px solid #2a3347', borderLeft:  '1px solid #2a3347' },
              { top: 16, right: 16,  borderTop: '1px solid #2a3347', borderRight: '1px solid #2a3347' },
              { bottom: 16, left: 16,  borderBottom: '1px solid #2a3347', borderLeft:  '1px solid #2a3347' },
              { bottom: 16, right: 16, borderBottom: '1px solid #2a3347', borderRight: '1px solid #2a3347' },
            ].map((s, i) => (
              <div key={i} style={{ position: 'absolute', width: '22px', height: '22px', ...s }} />
            ))}

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 14px',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', opacity: 0.5,
              }}>📷</div>
              <p style={{ fontSize: '0.78rem', fontWeight: 600, color: '#4a5568', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                Camera Offline
              </p>
              <p style={{ fontSize: '0.68rem', color: '#2a3347', lineHeight: 1.7 }}>
                Set <code style={{ color: '#8892a4', fontFamily: 'monospace' }}>ESP32_CAM_URL</code> in CameraFeed.jsx
              </p>
            </div>
          </div>
        )}

        {/* Bottom badge */}
        <div style={{
          position: 'absolute', bottom: '12px', left: '12px',
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
          padding: '5px 11px', borderRadius: '6px',
          fontSize: '0.65rem', fontFamily: 'monospace', color: '#8892a4',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: live ? '#22d3a0' : '#2a3347', display: 'inline-block' }}
            className={live ? 'dot-live' : ''} />
          {live ? 'LIVE' : 'DEMO'} · ESP32-CAM
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '10px 18px', borderTop: '1px solid #2a3347' }}>
        <p style={{ fontSize: '0.65rem', color: '#4a5568', lineHeight: 1.6 }}>
          <span style={{ color: '#d4a84b' }}>To connect:</span>{' '}
          set <code style={{ color: '#8892a4', fontFamily: 'monospace' }}>ESP32_CAM_URL</code> to{' '}
          <code style={{ color: '#8892a4', fontFamily: 'monospace' }}>http://&lt;IP&gt;/stream</code>
        </p>
      </div>
    </div>
  )
}
