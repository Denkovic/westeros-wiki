import { useEffect, useState } from 'react';
import { getByUrl, getCached } from '../services/api';

/**
 * Resolves a list of API URLs (a character's house, parents, books...) into
 * full objects. Returns a map { url: object | null }, where null means the
 * request failed. Missing keys are still loading.
 */
export function useResources(urls) {
  const key = urls.join('|');
  const [resolved, setResolved] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const initial = {};
    urls.forEach((url) => {
      const cached = getCached(url);
      if (cached) initial[url] = cached;
    });
    setResolved(initial);

    urls
      .filter((url) => !initial[url])
      .forEach((url) => {
        getByUrl(url, { signal: controller.signal })
          .then((data) => setResolved((prev) => ({ ...prev, [url]: data })))
          .catch((err) => {
            if (err.name !== 'AbortError') setResolved((prev) => ({ ...prev, [url]: null }));
          });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return resolved;
}
