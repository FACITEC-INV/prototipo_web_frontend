import es from './es.json' with { type: 'json' };
import en from './en.json' with { type: 'json' };

export const dashboardMessages = { es, en };
export const DASHBOARD_LOCALE_KEY = 'water-monitoring.dashboard-language';
export const validLocale = locale => locale === 'en' ? 'en' : 'es';

export function dashboardText(locale, key, values = {}) {
  const text = key.split('.').reduce((entry, part) => entry?.[part], dashboardMessages[validLocale(locale)]);
  return typeof text === 'string' ? text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match) : key;
}

function flatten(catalog, prefix = '') {
  return Object.entries(catalog).flatMap(([key, value]) => {
    const id = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [[id, value]] : Array.isArray(value) ? [] : flatten(value, id);
  });
}
const messageIds = new Map(flatten(es).map(([id, value]) => [value, id]));
const escapePattern = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patterns = flatten(es).filter(([, value]) => value.includes('{value}')).map(([id, value]) => ({
  id, pattern: new RegExp('^' + value.split('{value}').map(escapePattern).join('(.*)') + '$'),
}));

/** Translate existing dashboard strings without changing validators or API data. */
export function dashboardMessage(locale, message) {
  if (typeof message !== 'string' || locale !== 'en') return message;
  const id = messageIds.get(message);
  if (id) return dashboardText(locale, id);
  for (const entry of patterns) {
    const match = message.match(entry.pattern);
    if (match) return dashboardText(locale, entry.id, { value: match[1] });
  }
  if (message === 'Failed to fetch') return dashboardText(locale, 'errors.NETWORK_ERROR');
  return message;
}

const units = { ec: 'µS/cm', do: 'mg/L', ph: null, temp: '°C', tds: 'ppm', turb: 'NTU' };

/** Derive a translated chart while retaining its data, names and category order. */
export function localizeChart(config, locale) {
  const t = (key, values) => dashboardText(locale, key, values);
  const label = t('parameters.' + config.id);
  const xLabel = value => typeof value !== 'string' || locale !== 'en' ? value : value
    .replace(/^(\d{2} )?(Ene|Feb|Mar|Abr|May|Jun|Jul|Ago|Sep|Oct|Nov|Dic)(?=-|\s|$)/, (_, day, month) =>
      (day ?? '') + en.chart.months[es.chart.months.indexOf(month)])
    .replace(' a ', ' to ');
  return {
    ...config,
    title: { ...config.title, text: label + (units[config.id] ? ` (${units[config.id]})` : '') },
    yaxis: { ...config.yaxis, title: { ...config.yaxis?.title, text: t('chart.axis', { parameter: label }) } },
    xaxis: { ...config.xaxis, categories: config.xaxis?.categories?.map(xLabel) },
    series: config.series.map(series => ({ ...series, data: series.data.map(point => ({ ...point, x: xLabel(point.x) })) })),
    chart: { ...config.chart, defaultLocale: validLocale(locale), locales: ['es', 'en'].map(name => ({ name, options: { toolbar: dashboardMessages[name].chart.toolbar } })) },
  };
}
