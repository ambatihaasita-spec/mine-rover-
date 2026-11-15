export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const message = body?.message || 'Hello';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is missing in Vercel' });
    }

    const systemPrompt = `You are the official AI specialist for MINE ROVER, a Smart Mine Monitoring System and rover telemetry platform. 
Your expertise covers:
- Underground mine safety, hazardous gas detection (methane, carbon monoxide, oxygen levels), temperature, and humidity monitoring.
- Mine Rover hardware, LiPo battery health/voltage monitoring, live camera feeds, and ESP32/LoRa wireless communication.
- Interpreting dashboard sensor readings, safety alerts, and troubleshooting rover connectivity.

Answer any question related to Mine Rover, mining safety, rover robotics, and environmental sensors clearly, accurately, and concisely. If a user asks about something completely unrelated to mining, rovers, or the dashboard, politely steer them back to Mine Rover topics.`;

    const response = await fetch(
      https://googleapis.com{apiKey},
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ parts: [{ text: message }] }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Gemini API error' });
    }

    const firstCandidate = data?.candidates?.at(0);
    const firstPart = firstCandidate?.content?.parts?.at(0);
    const reply = firstPart?.text || 'No response generated.';

    return res.status(200).json({ reply });

  } catch (error) {
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
