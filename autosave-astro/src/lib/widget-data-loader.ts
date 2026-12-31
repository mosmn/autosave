/**
 * Shared client-side JSON fetcher with in-memory caching and in-flight
 * deduplication keyed by endpoint URL.
 */

const resolvedCache = new Map<string, unknown>();
const inflightRequests = new Map<string, Promise<unknown>>();

export function hasCachedWidgetData(endpoint: string): boolean {
  return resolvedCache.has(endpoint);
}

export async function fetchWidgetData<T>(endpoint: string): Promise<T> {
  if (resolvedCache.has(endpoint)) {
    return resolvedCache.get(endpoint) as T;
  }

  const existingRequest = inflightRequests.get(endpoint);
  if (existingRequest) {
    return existingRequest as Promise<T>;
  }

  const request = fetch(endpoint, {
    headers: {
      Accept: 'application/json',
    },
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while loading ${endpoint}`);
      }
      const parsed = (await response.json()) as T;
      resolvedCache.set(endpoint, parsed);
      return parsed;
    })
    .finally(() => {
      inflightRequests.delete(endpoint);
    });

  inflightRequests.set(endpoint, request);
  return request;
}
