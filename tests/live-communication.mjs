import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const context = JSON.parse(await readFile(process.env.CONTRACT_CONTEXT, 'utf8'));
process.env.NEXT_PUBLIC_API_BASE = context.api;
const { fetchAllDevices } = await import('../stores/monitoring/selectDevicesActions.js');
const { $selectedRiversList } = await import('../stores/monitoring/selectDevicesStatus.js');
const { $yearsStatus, $monthStatus, $dayStatus } = await import('../stores/monitoring/dateInputStatus.js');
const { handleQuerySubmit } = await import('../stores/monitoring/queryActions.js');
const { $monitoringData, $queryError } = await import('../stores/monitoring/queryStatus.js');
const { seriesGen } = await import('../stores/monitoring/chartGenerators.js');
const { parameters } = await import('../lib/parameters.js');
const { apiFetch } = await import('../lib/api.js');

await fetchAllDevices();
assert.equal($selectedRiversList.get()[0].id, context.deviceId);
$yearsStatus.set(2026); $monthStatus.set(12); $dayStatus.set(28);
await handleQuerySubmit();
assert.equal($queryError.get(), null);
const data = $monitoringData.get();
assert.equal(data[context.location].length, 3);
for (const parameter of parameters) {
  const series = seriesGen(parameter, $selectedRiversList.get(), data);
  assert.equal(series[0].name, 'Contract River');
  assert.equal(series[0].data.length, 3);
  assert.equal(series[0].data[1].y, parameter.code === 'ph' ? 7.4 : null);
}
const failure = await apiFetch(context.api+'/readings/add', { method: 'POST',
  headers: { 'Content-Type': 'application/json' }, body: '{}' });
assert.equal(failure.status, 401);
assert.equal((await failure.json()).response, 'La sesión no es válida.');
console.log('PASS: real frontend stores -> API -> chart series for all six parameters, including null and Spanish errors.');
