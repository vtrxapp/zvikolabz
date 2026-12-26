import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { call } from '../api/agent.js';

const run = (body, method = 'POST', ip = '1') => {
  const out = { headers: {} };
  const res = { setHeader(k, v) { out.headers[k] = v; }, status(s) { out.status = s; return res; }, json(j) { out.json = j; return res; }, end() { return res; } };
  handler({ method, headers: { 'x-real-ip': ip }, body }, res);
  return out;
};
const good = { name: 'Agent Test', business: 'Shop', need: 'website', contact: 'test@example.com', package: 'starter' };

test('lists its two actions and the real prices', () => {
  assert.equal(run({ jsonrpc: '2.0', id: 1, method: 'tools/list' }).json.result.tools.length, 2);
  assert.match(run({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'get_packages' } }).json.result.content[0].text, /\$350/);
});
test('prepares a request but never sends it', () => {
  const r = JSON.parse(call('request_prototype_or_quote', good).content[0].text);
  assert.equal(r.sent, false); assert.match(r.sendOnWhatsApp, /wa\.me\/263779044050/);
});
test('refuses incomplete or unknown details', () => {
  assert.equal(call('request_prototype_or_quote', { name: 'A' }).isError, true);
  assert.equal(call('request_prototype_or_quote', { ...good, extra: 'x' }).isError, true);
  assert.equal(call('request_prototype_or_quote', { ...good, contact: 'hello' }).isError, true);
});
test('handles bad requests and limits', () => {
  assert.equal(run(null).status, 400); assert.equal(run({}, 'GET').status, 405);
  assert.equal(run({ jsonrpc: '2.0', method: 'notifications/initialized' }).status, 202);
  let last; for (let i = 0; i < 22; i++) last = run({ jsonrpc: '2.0', id: i, method: 'ping' }, 'POST', '9');
  assert.equal(last.status, 429);
});
