
import React, { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Welcome to Mine Rover. I am your AI assistant. Ask me anything about our mine monitoring system!' }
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

    const appendBot = (text) => {
      setMessages((prev) => {
        const updated = [...prev];

        if (updated[updated.length - 1]?.role === 'bot') {
          updated[updated.length - 1] = { role: 'bot', text };
        } else {
          updated.push({ role: 'bot', text });
        }

        return updated;
      });
    };

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages
            .filter((m) => m.role === 'user' || m.role === 'bot')
            .map((m) => ({
              role: m.role === 'bot' ? 'model' : 'user',
              parts: [{ text: m.text }]
            }))
            .slice(-12)
        })
      });

      let data;

      try {
        data = await res.json();
      } catch {
        appendBot('Error: The server returned an invalid response.');
        return;
      }

      if (!res.ok) {
        appendBot('Error: ' + (data.error || 'Service unavailable.'));
        return;
      }

      if (!data.text) {
        appendBot('No response generated. Please try again.');
        return;
      }

      appendBot(data.text);

    } catch (err) {
      appendBot(
        'Error: ' + (err.message || 'Network error. Please check your connection.')
      );
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'What is Mine Rover?',
    'Which sensors are used?',
    'How does LoRa work?',
    'Explain mine safety alerts'
  ];

  const lastIsUser =
    messages.length > 0 &&
    messages[messages.length - 1].role === 'user';

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>

      {isOpen && (
        <div style={{
          marginBottom: '16px',
          width: 'min(390px, calc(100vw - 32px))',
          background: '#ffffff',
          border: '1px solid #dbeafe',
          borderRadius: '22px',
          boxShadow: '0 15px 50px rgba(30, 64, 175, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>

          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
            padding: '19px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            borderBottom: '1px solid #dbeafe'
          }}>

            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '15px',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '25px',
              boxShadow: '0 3px 12px rgba(37,99,235,0.12)'
            }}>
              🚜
            </div>

            <div style={{ flex: 1 }}>
              <div style={{
                color: '#172554',
                fontWeight: '700',
                fontSize: '15px'
              }}>
                Mine Rover AI
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '5px',
                color: '#64748b',
                fontSize: '11px'
              }}>
                <span style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#22c55e'
                }} />
                AI Assistant
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                border: 'none',
                background: '#ffffff',
                color: '#475569',
                fontSize: '18px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>

          {/* Chat area */}
          <div
            ref={scrollRef}
            style={{
              padding: '18px',
              height: '330px',
              overflowY: 'auto',
              background: '#f8fbff',
              display: 'flex',
              flexDirection: 'column',
              gap: '13px'
            }}
          >

            <div style={{
              fontSize: '10px',
              color: '#94a3b8',
              textAlign: 'center',
              letterSpacing: '1px',
              fontWeight: '600'
            }}>
              MINE ROVER SUPPORT
            </div>

            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '8px',
                  justifyContent:
                    msg.role === 'user' ? 'flex-end' : 'flex-start'
                }}
              >

                {msg.role === 'bot' && (
                  <div style={{
                    width: '28px',
                    height: '28px',
                    minWidth: '28px',
                    borderRadius: '10px',
                    background: '#dbeafe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px'
                  }}>
                    🚜
                  </div>
                )}

                <div style={{
                  padding: '11px 14px',
                  borderRadius: msg.role === 'user'
                    ? '16px 16px 4px 16px'
                    : '16px 16px 16px 4px',
                  maxWidth: '82%',
                  lineHeight: '1.6',
                  fontSize: '13px',
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere',
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, #2563eb, #3b82f6)'
                    : '#ffffff',
                  color: msg.role === 'user' ? '#ffffff' : '#334155',
                  border: msg.role === 'user'
                    ? 'none'
                    : '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(15,23,42,0.04)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && lastIsUser && (
              <div style={{
                color: '#64748b',
                fontSize: '12px',
                fontStyle: 'italic',
                paddingLeft: '38px'
              }}>
                Mine Rover AI is thinking...
              </div>
            )}

            {/* Suggested questions */}
            {messages.length === 1 && !loading && (
              <div style={{ marginTop: '8px' }}>
                <div style={{
                  fontSize: '11px',
                  color: '#64748b',
                  fontWeight: '600',
                  marginBottom: '9px'
                }}>
                  QUICK QUESTIONS
                </div>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '7px'
                }}>
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => setInput(question)}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #bfdbfe',
                        color: '#2563eb',
                        borderRadius: '20px',
                        padding: '8px 11px',
                        fontSize: '11px',
                        cursor: 'pointer',
                        fontWeight: '500'
                      }}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          <form
            onSubmit={sendMessage}
            style={{
              padding: '14px',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              padding: '5px 6px 5px 13px',
              border: '1px solid #dbeafe',
              borderRadius: '14px',
              background: '#f8fafc',
              boxShadow: '0 2px 8px rgba(37,99,235,0.04)'
            }}>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Mine Rover..."
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '9px 0',
                  fontSize: '12px',
                  color: '#1e293b',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent'
                }}
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '17px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading || !input.trim() ? 0.55 : 1
                }}
                aria-label="Send message"
              >
                ➤
              </button>
            </div>

            <div style={{
              textAlign: 'center',
              color: '#94a3b8',
              fontSize: '10px',
              marginTop: '10px'
            }}>
              Powered by Mine Rover AI
            </div>
          </form>
        </div>
      )}

      {/* Floating chatbot button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          marginLeft: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '60px',
          height: '60px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
          color: '#ffffff',
          border: '3px solid #ffffff',
          fontSize: '25px',
          boxShadow: '0 6px 22px rgba(37,99,235,0.35)',
          cursor: 'pointer'
        }}
        aria-label="Toggle Chat"
      >
        {isOpen ? '×' : '💬'}
      </button>
    </div>
  );
}
