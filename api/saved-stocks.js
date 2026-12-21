const { sendJson } = require('./lib/response');
const { supabaseRequest } = require('./lib/supabase');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  try {
    const rows = await supabaseRequest('saved_stocks?select=*&order=created_at.desc&limit=20');
    return sendJson(res, 200, { results: rows });
  } catch (error) {
    return sendJson(res, error.statusCode || 500, { error: error.message });
  }
};
