import es from './es.js';

export const DEFAULT_LOCALE = 'es';
export const DEFAULT_TIME_ZONE = 'America/Asuncion';
export const messages = es;
export const translateError = code => es.errors[code] ?? es.errors.UNKNOWN_ERROR;
