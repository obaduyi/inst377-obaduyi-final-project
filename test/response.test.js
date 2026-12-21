const test = require('node:test');
const assert = require('node:assert/strict');
const { sendJson } = require('../api/lib/response');

test('sendJson sets JSON status and body', () => {
  const headers = {};
  const response = {
    setHeader(name, value) { headers[name] = value; },
    end(body) { this.body = body; }
  };

  sendJson(response, 201, { ok: true });

  assert.equal(response.statusCode, 201);
  assert.equal(headers['Content-Type'], 'application/json');
  assert.equal(response.body, '{"ok":true}');
});
