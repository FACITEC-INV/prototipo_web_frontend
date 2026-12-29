import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardMessages, dashboardText, dashboardMessage, localizeChart, validLocale } from '../app/monitoreo/i18n/messages.js';
import { translateError } from '../lib/i18n/index.js';

test('dashboard catalogs have matching keys and placeholders; other pages keep Spanish', () => {
  function compare(es, en, prefix = '') {
    assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort(), prefix);
    for (const key of Object.keys(es)) {
      if (typeof es[key] === 'object') compare(es[key], en[key], prefix + key + '.');
      else {
        assert.ok(es[key].trim() && en[key].trim(), prefix + key);
        assert.deepEqual(es[key].match(/\{\w+\}/g), en[key].match(/\{\w+\}/g), prefix + key);
      }
    }
  }
  compare(dashboardMessages.es, dashboardMessages.en);
  assert.equal(validLocale('en'), 'en');
  assert.equal(validLocale('fr'), 'es');
  assert.equal(dashboardText('en', 'subscription.description'), 'Subscribe to receive alerts about river conditions!');
  assert.equal(dashboardText('es', 'filters.query'), 'Consultar');
  assert.equal(dashboardText('en', 'parameters.do'), 'Dissolved oxygen');
  assert.equal(translateError('INVALID_REQUEST'), 'Revise los datos enviados.');
});

test('stored dashboard validation and notification text follows the selected language', () => {
  assert.equal(dashboardMessage('en', 'Consulta realizada con éxito.'), 'Query completed successfully.');
  assert.equal(dashboardMessage('en', 'Mínimo 3 caracteres'), 'Minimum 3 characters');
  assert.equal(dashboardMessage('en', 'Año<=2026'), 'Year<=2026');
  assert.equal(dashboardMessage('en', 'Mes<=12/2026'), 'Month<=12/2026');
  assert.equal(dashboardMessage('en', 'Día<=29/12/2026'), 'Day<=29/12/2026');
  assert.equal(dashboardMessage('en', 'Error al consultar datos para Río Bueno.'), 'Failed to query data for Río Bueno.');
  assert.equal(dashboardMessage('en', 'Revise los datos enviados.'), 'Please check the submitted data.');
  assert.equal(dashboardMessage('es', 'Seleccione un río.'), 'Seleccione un río.');
  assert.equal(dashboardMessage('en', null), null);
});

test('chart labels translate while readings, river names and category order stay intact', () => {
  const config = {
    id: 'ec', chart: { type: 'line', zoom: { enabled: true } },
    title: { text: 'Conductividad (µS/cm)' },
    yaxis: { title: { text: 'Valores de Conductividad' }, min: 0, max: 1500 },
    xaxis: { categories: ['02 Ene 10:00 a 10:59', 'Abr-02', 'Dic'] },
    series: [{ name: 'Río Bueno', data: [{ x: '02 Ene 10:00 a 10:59', y: 0 }, { x: 'Abr-02', y: null }, { x: 'Dic', y: 123.45 }] }],
  };
  const original = structuredClone(config);
  const en = localizeChart(config, 'en');
  assert.equal(en.title.text, 'Conductivity (µS/cm)');
  assert.equal(en.yaxis.title.text, 'Conductivity values');
  assert.deepEqual(en.xaxis.categories, ['02 Jan 10:00 to 10:59', 'Apr-02', 'Dec']);
  assert.equal(en.series[0].name, 'Río Bueno');
  assert.deepEqual(en.series[0].data.map(p => p.y), [0, null, 123.45]);
  assert.equal(en.chart.defaultLocale, 'en');
  assert.equal(en.chart.locales[1].options.toolbar.exportToCSV, 'Download CSV');
  assert.deepEqual(config, original);
  const es = localizeChart(config, 'es');
  assert.equal(es.title.text, original.title.text);
  assert.deepEqual(es.series, original.series);
});
