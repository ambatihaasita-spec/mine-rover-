import React, { useState } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! How can I help you with Mine Rover today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = 'AQ.Ab8RN6JYvaBAYbAmA5awVd71tveZyxfzeLoPBFyp_z-w5UXBmQ';

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setLoading(true);

   try {
      const host = ['generativelanguage', 'googleapis', 'com'].join('.');
      const res = await fetch(
        'https://' + host + '/v1beta/models/gemini-2.5-flash:generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': API_KEY
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: 'You are the AI specialist for MINE ROVER, a Smart Mine Monitoring System. Answer any question about Mine Rover, mine safety, gas sensors, temperature, humidity, LiPo battery monitoring, camera feeds, and ESP32/LoRa connectivity clearly and concisely.' }]
            },
            contents: [{ parts: [{ text: userText }] }]
          })
        }
      );

      const data = await res.json();

      if (res.ok) {
        const reply = data.candidates.at(0).content.parts.at(0).text;
        setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
      } else {
        setMessages((prev) => [...prev, { role: 'bot', text: 'Error: ' + (data.error?.message || 'API error') }]);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Error: ' + err.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 9999, fontFamily: 'sans-serif' }}>
      {isOpen && (
        <div style={{
          marginBottom: '12px',
          width: '340px',
          backgroundColor: '#ffffff',
          border: '1px solid #d1d5db',
          borderRadius: '16px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <div style={{
            backgroundColor: '#1e293b',
            color: '#ffffff',
            padding: '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontWeight: '600', fontSize: '14px' }}>Mine Rover AI Assistant</span>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '16px', cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>

          <div style={{
            padding: '14px',
            height: '280px',
            overflowY: 'auto',
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '13px'
          }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 12px',
                  borderRadius: '12px',
                  maxWidth: '82%',
                  lineHeight: '1.4',
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: msg.role === 'user' ? '#2563eb' : '#ffffff',
                  color: msg.role === 'user' ? '#ffffff' : '#1e293b',
                  border: msg.role === 'user' ? 'none' : '1px solid #e2e8f0'
                }}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div style={{ color: '#64748b', fontSize: '12px', fontStyle: 'italic' }}>Thinking...</div>}
          </div>

          <form onSubmit={sendMessage} style={{
            padding: '10px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            gap: '8px'
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              style={{
                flex: 1,
                padding: '8px 12px',
                fontSize: '13px',
                color: '#1e293b',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: '#2563eb',
                color: '#ffffff',
                border: 'none',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                opacity: loading ? 0.6 : 1
              }}
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          marginLeft: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          border: 'none',
          fontSize: '22px',
          boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)',
          cursor: 'pointer'
        }}
        aria-label="Toggle Chat"
      >
        💬
      </button>
    </div>
  );
}
