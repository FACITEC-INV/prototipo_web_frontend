import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEnvelope } from '../lib/api.js';
import { parameters } from '../lib/parameters.js';
import { seriesGen } from '../stores/monitoring/chartGenerators.js';

test('canonical and transitional envelopes have identical data', () => {
  for (const body of [{ success: true, data: [1] }, { success: true, response: [1] }]) {
    assert.deepEqual(normalizeEnvelope(body).data, [1]);
  }
  assert.equal(normalizeEnvelope({ success: true, data: false }).data, false);
  assert.equal(normalizeEnvelope({ success: false, error: { code: 'INVALID_REQUEST' } }).response,
    'Revise los datos enviados.');
  assert.equal(normalizeEnvelope(null).success, false);
});

test('six English abbreviations have Spanish labels and explicit units', () => {
  assert.deepEqual(parameters.map(p => p.code).sort(), ['do', 'ec', 'ph', 'tds', 'temp', 'turb']);
  assert.equal(parameters.find(p => p.code === 'do').label, 'Oxígeno disuelto');
  assert.equal(parameters.find(p => p.code === 'ec').unit, 'µS/cm');
});

test('chart series preserve missing measurements and zero', () => {
  const series = seriesGen({ code: 'turb' }, [{ location: 'site', riverName: 'Río' }], {
    site: [null, 0, 2.345].map(turb => ({ turb, month: 12, day: null, hour: null })),
  });
  assert.deepEqual(series[0].data.map(p => p.y), [null, 0, 2.35]);
});
