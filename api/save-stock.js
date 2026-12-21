const { sendJson } = require('./lib/response');
const { supabaseRequest } = require('./lib/supabase');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const ticker = String(req.body?.ticker || '').trim().toUpperCase();
  const mentions = Number(req.body?.mentions);
  if (!ticker || ticker.length > 10 || !Number.isFinite(mentions) || mentions < 0) {
    return sendJson(res, 400, { error: 'A valid ticker and non-negative mentions value are required' });
  }

  try {
    const rows = await supabaseRequest('saved_stocks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: JSON.stringify({ ticker, mentions })
    });
    return sendJson(res, 201, { result: rows[0] });
  } catch (error) {
    return sendJson(res, error.statusCode || 500, { error: error.message });
  }
};
