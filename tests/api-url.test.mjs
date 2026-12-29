import test from 'node:test';
import assert from 'node:assert/strict';
import { isLocalHostname, resolveApiBase, getApiUrl } from '../lib/api-url.js';
import { apiFetch } from '../lib/api.js';

test('local hosts are recognized without matching public addresses or lookalike domains', () => {
  for (const host of ['192.168.0.25', '10.0.1.8', '172.16.0.1', '172.31.255.254', '127.0.0.1', '127.1.2.3', '169.254.1.2', 'localhost', 'app.localhost', '[::1]', '[fd12:3456::1]', '[fe80::1234]']) {
    assert.equal(isLocalHostname(host), true, host);
  }
  for (const host of ['example.com', 'localhost.example.com', '192.168.0.25.example.com', '172.15.0.1', '172.32.0.1', '192.169.1.1', '8.8.8.8', '192.168.1.999', '[2001:db8::1]']) {
    assert.equal(isLocalHostname(host), false, host);
  }
});

test('local browser access overrides the configured API host and port', () => {
  const publicApi = 'https://api.example.com/api';
  for (const hostname of ['192.168.0.25', '10.5.0.3', '172.20.1.2', 'localhost', '127.0.0.1']) {
    const location = { hostname, protocol: 'http:', port: '3000' };
    assert.equal(resolveApiBase(publicApi, location), `http://${hostname}:8080/api`);
    assert.equal(getApiUrl('/readings/averages?location=A%20B&year=2026', location, publicApi),
      `http://${hostname}:8080/api/readings/averages?location=A%20B&year=2026`);
  }
  assert.equal(resolveApiBase(publicApi, { hostname: '[::1]', protocol: 'http:' }), 'http://[::1]:8080/api');
  assert.equal(resolveApiBase(publicApi, { hostname: '192.168.0.25', protocol: 'https:' }), 'https://192.168.0.25:8080/api');
});

test('public domains and server-side execution retain the configured base and explicit URLs', () => {
  const location = { hostname: 'water.example.com', protocol: 'https:' };
  assert.equal(getApiUrl('/devices/all', location, 'https://api.example.com/api/'), 'https://api.example.com/api/devices/all');
  assert.equal(getApiUrl('/devices/all', undefined, 'http://backend:8080/api'), 'http://backend:8080/api/devices/all');
  assert.equal(getApiUrl('/devices/all', location, ''), '/api/devices/all');
  assert.equal(getApiUrl('https://explicit.example.com/api/devices/all', { hostname: 'localhost' }), 'https://explicit.example.com/api/devices/all');
});

test('apiFetch resolves each request at runtime and preserves options and envelope normalization', async () => {
  const oldFetch = globalThis.fetch;
  const oldWindow = globalThis.window;
  const calls = [];
  const options = { method: 'POST', headers: { Authorization: 'Bearer test-token' }, body: '{"name":"Test"}' };
  try {
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return { ok: true, status: 200, headers: new Headers(), json: async () => ({ success: true, data: false }) };
    };
    globalThis.window = { location: { hostname: '192.168.5.10', protocol: 'http:' } };
    const response = await apiFetch('/subscriptions/save', options);
    assert.equal(calls[0].url, 'http://192.168.5.10:8080/api/subscriptions/save');
    assert.equal(calls[0].options, options);
    assert.equal((await response.json()).data, false);
    globalThis.window.location.hostname = '10.20.30.40';
    await apiFetch('/devices/all');
    assert.equal(calls[1].url, 'http://10.20.30.40:8080/api/devices/all');
  } finally {
    globalThis.fetch = oldFetch;
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  }
});
