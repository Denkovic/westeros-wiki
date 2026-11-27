import { useCallback, useEffect, useState } from 'react';
import { fetchCollection } from '../services/api';

/**
 * Loads a whole collection ('books' | 'characters' | 'houses').
 * `items` fills up progressively while pages arrive, `loading` stays true
 * until the last page is in.
 */
export function useCollection(type) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setItems([]);
    setLoading(true);
    setError(null);

    fetchCollection(type, { signal: controller.signal, onProgress: setItems })
      .then((all) => {
        setItems(all);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [type, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { items, loading, error, retry };
}
