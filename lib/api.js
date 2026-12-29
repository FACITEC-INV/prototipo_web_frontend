import { translateError } from './i18n/index.js';
import { getApiUrl } from './api-url.js';

/** Normalize the canonical envelope and the legacy response during rollout. */
export function normalizeEnvelope(body) {
  if (!body || typeof body !== 'object' || typeof body.success !== 'boolean') {
    return { success: false, data: null, response: translateError('UNKNOWN_ERROR'),
      error: { code: 'UNKNOWN_ERROR' } };
  }
  const code = body.error?.code ?? (body.success ? null : body.response);
  const data = body.success ? (body.data ?? body.response) : null;
  return { ...body, data, error: code ? { code } : null,
    response: body.success ? data : translateError(code) };
}

/** A single place for transport and response decoding in the stores. */
export async function apiFetch(url, options) {
  const response = await globalThis.fetch(getApiUrl(url), options);
  return {
    ok: response.ok, status: response.status, headers: response.headers,
    json: async () => {
      try { return normalizeEnvelope(await response.json()); }
      catch { return normalizeEnvelope(null); }
    },
  };
}
