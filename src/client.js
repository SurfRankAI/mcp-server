/**
 * Thin HTTP client for the SurfRank public API.
 *
 * Reads `SURFRANK_API_KEY` from the environment (passed by the host — e.g.
 * Claude Desktop config, Cursor, Windsurf, ChatGPT MCP connector). Base URL
 * defaults to production but can be overridden via `SURFRANK_API_URL` for
 * staging/local dev.
 */

const DEFAULT_BASE_URL = 'https://api.surfrank.ai/api/v1/public';

function baseUrl() {
  const url = (process.env.SURFRANK_API_URL || DEFAULT_BASE_URL).replace(/\/+$/, '');
  return url;
}

function apiKey() {
  const key = process.env.SURFRANK_API_KEY;
  if (!key) {
    throw new Error(
      'SURFRANK_API_KEY environment variable is not set. ' +
      'Generate a key at https://app.surfrank.ai/api-management and pass it to the MCP server via your client configuration.'
    );
  }
  return key;
}

/**
 * Low-level request. Throws with a structured message on non-2xx so the
 * agent sees the SurfRank error verbatim (e.g. "insufficient credits",
 * "API key does not have access to this project").
 */
export async function request(method, path, { query, body } = {}) {
  const url = new URL(baseUrl() + path);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
  }

  const headers = {
    'X-API-Key': apiKey(),
    Accept: 'application/json',
    'User-Agent': '@surfrank/mcp-server',
  };
  const init = { method, headers };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(url, init);
  } catch (err) {
    throw new Error(`SurfRank API network error: ${err.message}`);
  }

  const text = await res.text();
  let parsed;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = null;
  }

  if (!res.ok) {
    const apiMsg = parsed?.error || parsed?.message || text || res.statusText;
    const err = new Error(`SurfRank ${res.status}: ${apiMsg}`);
    err.status = res.status;
    err.body = parsed;
    throw err;
  }

  return parsed;
}

export const api = {
  get: (path, query) => request('GET', path, { query }),
  post: (path, body) => request('POST', path, { body }),
  patch: (path, body) => request('PATCH', path, { body }),
  delete: (path) => request('DELETE', path),
};
