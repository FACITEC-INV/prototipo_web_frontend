import { messages } from './i18n/index.js';

export const parameters = [
  { code: 'ec', unit: 'µS/cm' }, { code: 'do', unit: 'mg/L' },
  { code: 'ph', unit: null }, { code: 'temp', unit: '°C' },
  { code: 'tds', unit: 'ppm' }, { code: 'turb', unit: 'NTU' },
].map(parameter => ({ ...parameter, label: messages.parameters[parameter.code] }));
