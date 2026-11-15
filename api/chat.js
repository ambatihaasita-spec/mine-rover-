
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Gemini API key is missing' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 50000);

  try {
    const body = typeof req.body === 'string'
      ? JSON.parse(req.body)
      : req.body;

    const message = body?.message;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemPrompt = `You are the official AI specialist for MINE ROVER, a Smart Mine Monitoring System and rover telemetry platform.

Your expertise covers:
- Underground mine safety and hazardous gas detection.
- Temperature and humidity monitoring.
- Mine Rover hardware and battery monitoring.
- ESP32 and LoRa communication.
- Blynk dashboard readings, alerts and troubleshooting.

Answer accurately, concisely and clearly. Focus on Mine Rover and its technology.`;

    const history = Array.isArray(body.history)
      ? body.history.slice(-8)
      : [];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            ...history,
            { role: 'user', parts: [{ text: message }] }
          ],
          generationConfig: {
            maxOutputTokens: 300
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Gemini API error'
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('');

    if (!answer) {
      return res.status(502).json({
        error: 'Gemini returned an empty response.'
      });
    }

    return res.status(200).json({ text: answer });

  } catch (error) {
    if (error.name === 'AbortError') {
      return res.status(504).json({
        error: 'Gemini took too long. Please try again.'
      });
    }

    return res.status(500).json({
      error: error.message || 'Internal server error'
    });

  } finally {
    clearTimeout(timeout);
  }
}
