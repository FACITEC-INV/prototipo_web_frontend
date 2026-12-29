import { notify as globalNotify } from '../notification/notify';

/** Dashboard alerts are translated by the dashboard, independently of the rest of the site. */
export const notify = (message, type = 'info', duration = 8000) =>
  globalNotify(message, type === 'warn' ? 'warning' : type, duration, { scope: 'monitoring' });
