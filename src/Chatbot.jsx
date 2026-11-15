import React, { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! How can I help you with Mine Rover today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const userText = input.trim();
    if (!userText || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setLoading(true);

    let accumulated = '';
    let botStarted = false;

    const appendBot = (text) => {
      if (!botStarted) {
        botStarted = true;
        setMessages((prev) => [...prev, { role: 'bot', text }]);
      } else {
        setMessages((prev) => {
          const u = [...prev];
          u[u.length - 1] = { role: 'bot', text };
          return u;
        });
      }
    };

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
  message: userText,
  history: messages
    .filter((m) => m.role === 'user' || m.role === 'bot')
    .slice(0, -1)
    .map((m) => ({
      role: m.role === 'bot' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }))
    .slice(-12)
})
      });

      if (!res.ok || !res.body) {
        let errMsg = 'Service unavailable. Please try again.';
        try {
          const errData = await res.json();
          errMsg = errData.error || errMsg;
        } catch {}
        appendBot('Error: ' + errMsg);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buffer.indexOf('\n')) !== -1) {
          const line = buffer.slice(0, nl);
          buffer = buffer.slice(nl + 1);
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const payload = trimmed.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const obj = JSON.parse(payload);
            if (obj.error) {
              appendBot('Error: ' + obj.error);
              return;
            }
            if (obj.text) {
              accumulated += obj.text;
              appendBot(accumulated);
            }
          } catch {
            // ignore malformed fragments
          }
        }
      }

      if (!botStarted) {
        appendBot('No response generated. Please try again.');
      }
    } catch (err) {
      appendBot('Error: ' + (err.message || 'Network error. Please check your connection.'));
    } finally {
      setLoading(false);
    }
  };

  const lastIsUser = messages.length > 0 && messages[messages.length - 1].role === 'user';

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

          <div
            ref={scrollRef}
            style={{
              padding: '14px',
              height: '280px',
              overflowY: 'auto',
              backgroundColor: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              fontSize: '13px'
            }}
          >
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
                  border: msg.role === 'user' ? 'none' : '1px solid #e2e8f0',
                  whiteSpace: 'pre-wrap'
                }}
              >
                {msg.text}
              </div>
            ))}
            {loading && lastIsUser && <div style={{ color: '#64748b', fontSize: '12px', fontStyle: 'italic' }}>Thinking...</div>}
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
