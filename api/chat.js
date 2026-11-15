export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const message = body?.message;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is missing in Vercel' });
    }

    const systemPrompt = `You are the official AI specialist for MINE ROVER, a Smart Mine Monitoring System and rover telemetry platform.
Your expertise covers:
- Underground mine safety, hazardous gas detection (methane, carbon monoxide, oxygen levels), temperature, and humidity monitoring.
- Mine Rover hardware, LiPo battery health/voltage monitoring, live camera feeds, and ESP32/LoRa wireless communication.
- Interpreting dashboard sensor readings, safety alerts, and troubleshooting rover connectivity.

Answer concisely and accurately, focused only on Mine Rover, mining safety, rover robotics, sensors, ESP32/LoRa, and dashboard data. Keep replies short and to the point. If a user asks about something unrelated, politely steer them back to Mine Rover topics.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent?alt=sse&key=${apiKey}`;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
       contents: [
  ...(Array.isArray(body?.history) ? body.history.slice(-12) : []),
  { role: 'user', parts: [{ text: message }] }
],
        generationConfig: { temperature: 0.4, maxOutputTokens: 400 }
      })
    });

    if (!response.ok) {
      let errMsg = 'Gemini API error';
      try {
        const errData = await response.json();
        errMsg = errData.error?.message || errMsg;
      } catch {
        try {
          errMsg = await response.text();
        } catch {}
      }
      res.write(`data: ${JSON.stringify({ error: errMsg })}\n\n`);
      res.end();
      return;
    }

    const reader = response.body.getReader();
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
          const parsed = JSON.parse(payload);
          const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            res.write(`data: ${JSON.stringify({ text })}\n\n`);
          }
        } catch {
          // ignore malformed SSE fragments
        }
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    }
    res.write(`data: ${JSON.stringify({ error: error.message || 'Internal server error' })}\n\n`);
    res.end();
  }
}
