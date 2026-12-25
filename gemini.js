module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: { message: 'POST only' } });
  try {
    const { apiKey, contents } = req.body || {};
    const ep = ['https://', 'generativelanguage.', 'googleapis.com', '/v1beta/models/gemini-2.5-flash:generateContent'].join('');
    const r = await fetch(ep, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents })
    });
    const rawTxt = await r.text();
    try {
      return res.status(r.status).json(JSON.parse(rawTxt));
    } catch (err) {
      return res.status(r.status || 500).json({ error: { message: rawTxt || 'Empty response from Google' } });
    }
  } catch (e) {
    return res.status(500).json({ error: { message: e.message } });
  }
};