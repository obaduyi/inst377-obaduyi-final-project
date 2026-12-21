const { sendJson } = require('./lib/response');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  try {
    const response = await fetch('https://apewisdom.io/api/v1.0/filter/all-stocks/page/1');
    if (!response.ok) throw new Error(`External provider returned ${response.status}`);
    const data = await response.json();
    return sendJson(res, 200, {
      provider: 'ApeWisdom',
      results: (data.results || []).slice(0, 10)
    });
  } catch (error) {
    return sendJson(res, 502, { error: 'Unable to retrieve external stock data', detail: error.message });
  }
};
