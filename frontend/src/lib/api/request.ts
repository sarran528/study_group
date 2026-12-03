type ResilientRequestInit = RequestInit & {
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
};

const DEFAULT_TIMEOUT_MS = 15000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_DELAY_MS = 600;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isRetriableStatus = (status: number) => status === 408 || status === 429 || status >= 500;

async function fetchWithRetry(url: string, options: ResilientRequestInit): Promise<Response> {
  const {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries = DEFAULT_RETRIES,
    retryDelayMs = DEFAULT_RETRY_DELAY_MS,
    ...init
  } = options;

  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, { ...init, signal: controller.signal });
      clearTimeout(timer);

      if (isRetriableStatus(response.status) && attempt < retries) {
        await delay(retryDelayMs * (attempt + 1));
        continue;
      }

      return response;
    } catch (error) {
      clearTimeout(timer);
      lastError = error;

      if (attempt < retries) {
        await delay(retryDelayMs * (attempt + 1));
        continue;
      }

      throw error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Request failed');
}

const inFlightJson = new Map<string, Promise<unknown>>();

/**
 * Fetch JSON with a timeout, limited retries and in-flight de-duplication for GETs.
 * This keeps slow database responses from hanging the UI forever and prevents
 * identical requests (e.g. dashboard + prefetch) from doubling the load.
 */
export function fetchJson<T>(url: string, options: ResilientRequestInit = {}): Promise<T> {
  const method = (options.method ?? 'GET').toUpperCase();
  const key = `${method} ${url}`;

  if (method === 'GET' && inFlightJson.has(key)) {
    return inFlightJson.get(key) as Promise<T>;
  }

  const promise = (async () => {
    const response = await fetchWithRetry(url, options);

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(`Request failed: ${response.status} ${errorText}`.trim());
    }

    return (await response.json()) as T;
  })().finally(() => {
    if (method === 'GET') {
      inFlightJson.delete(key);
    }
  });

  if (method === 'GET') {
    inFlightJson.set(key, promise);
  }

  return promise;
}
