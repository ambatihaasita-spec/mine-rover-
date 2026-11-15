
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string'
      ? JSON.parse(req.body)
      : req.body;

    const message = body?.message;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is missing in Vercel'
      });
    }

    const systemPrompt = `You are the official AI specialist for MINE ROVER, a Smart Mine Monitoring System and rover telemetry platform.
Your expertise covers:
- Underground mine safety, hazardous gas detection (methane, carbon monoxide, oxygen levels), temperature, and humidity monitoring.
- Mine Rover hardware, LiPo battery health/voltage monitoring, live camera feeds, and ESP32/LoRa wireless communication.
- Interpreting dashboard sensor readings, safety alerts, and troubleshooting rover connectivity.

Answer concisely and accurately, focused only on Mine Rover, mining safety, rover robotics, sensors, ESP32/LoRa, and dashboard data. Keep replies short and to the point. If a user asks about something unrelated, politely steer them back to Mine Rover topics.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent?alt=sse&key=${apiKey}`;

    const requestBody = {
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      },
      contents: [
        ...(Array.isArray(body?.history) ? body.history.slice(-12) : []),
        { role: 'user', parts: [{ text: message }] }
      ],
      generationConfig: {
        maxOutputTokens: 400
      }
    };

    // Retry temporary Gemini errors up to 3 times.
    let response;
    const retryableStatuses = [408, 429, 500, 502, 503, 504];

    for (let attempt = 0; attempt < 4; attempt++) {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) break;

      if (
        !retryableStatuses.includes(response.status) ||
        attempt === 3
      ) {
        break;
      }

      await new Promise(resolve =>
        setTimeout(resolve, 1000 * (2 ** attempt))
      );
    }

    if (!response.ok) {
      const errorText = await response.text();
      let errMsg = 'Gemini API error';

      try {
        const errorData = JSON.parse(errorText);
        errMsg = errorData.error?.message || errMsg;
      } catch {
        errMsg = errorText || errMsg;
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');

      res.write(`data: ${JSON.stringify({ error: errMsg })}\n\n`);
      return res.end();
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = '';

    function processLine(line) {
      const trimmed = line.trim();

      if (!trimmed.startsWith('data:')) return;

      const payload = trimmed.slice(5).trim();

      if (!payload || payload === '[DONE]') return;

      try {
        const parsed = JSON.parse(payload);
        const text = parsed?.candidates?.[0]?.content?.parts
          ?.map(part => part.text || '')
          .join('');

        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      } catch {
        // Ignore malformed SSE fragments.
      }
    }

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      let nl;

      while ((nl = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 1);
        processLine(line);
      }
    }

    buffer += decoder.decode();

    if (buffer.trim()) {
      processLine(buffer);
    }

    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    }

    res.write(`data: ${JSON.stringify({
      error: error.message || 'Internal server error'
    })}\n\n`);

    res.end();
  }
}
