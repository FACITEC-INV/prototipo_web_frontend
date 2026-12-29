/** Hosts used to open the application directly on a local network. */
export function isLocalHostname(hostname = '') {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.localhost') || host === '::1') return true;
  if (/^f[cd][0-9a-f]{2}:/.test(host) || /^fe[89ab][0-9a-f]:/.test(host)) return true;
  const parts = host.split('.');
  if (parts.length !== 4 || parts.some(part => !/^\d{1,3}$/.test(part) || Number(part) > 255)) return false;
  const [first, second] = parts.map(Number);
  return first === 10 || first === 127 || (first === 172 && second >= 16 && second <= 31)
    || (first === 192 && second === 168) || (first === 169 && second === 254);
}

/** Resolve at request time so browser access, rather than build time, selects the LAN server. */
export function resolveApiBase(configuredBase, location) {
  if (location && isLocalHostname(location.hostname)) {
    const protocol = location.protocol === 'https:' ? 'https:' : 'http:';
    const hostname = location.hostname.replace(/^\[|\]$/g, '');
    const host = hostname.includes(':') ? `[${hostname}]` : hostname;
    return `${protocol}//${host}:8080/api`;
  }
  return (configuredBase?.trim() || '/api').replace(/\/+$/, '');
}

/** Store paths are relative to /api; explicitly supplied absolute URLs remain supported. */
export function getApiUrl(path, location = globalThis.window?.location, configuredBase = process.env.NEXT_PUBLIC_API_BASE) {
  if (typeof path !== 'string' || /^[a-z][a-z0-9+.-]*:\/\//i.test(path)) return path;
  const base = resolveApiBase(configuredBase, location);
  return `${base}/${path.replace(/^\/+/, '')}`;
}
