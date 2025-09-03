import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_REALTIME_MODEL || 'gpt-realtime';

if (!OPENAI_API_KEY) {
  console.error('Missing OPENAI_API_KEY in .env');
  process.exit(1);
}

app.use(express.static('public'));
app.get('/session', async (_req, res) => {
  // Create an ephemeral session token for WebRTC
  const r = await fetch('https://api.openai.com/v1/realtime/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
      'OpenAI-Beta': 'realtime=v1'
    },
    body: JSON.stringify({
      model: MODEL,
      voice: _req.query.voice || 'ash',                // pick a default voice
      // You can set defaults here (instructions, modalities, etc.)
    })
  });

  if (!r.ok) {
    const text = await r.text();
    res.status(r.status).send(text);
    return;
  }
  const json = await r.json(); // includes client_secret.value (ephemeral token)
  res.json(json);
});

app.listen(PORT, () => {
  console.log(`➡ http://localhost:${PORT}`);
});