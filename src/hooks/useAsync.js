import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async function (which receives an AbortSignal) whenever `deps`
 * change, and exposes { data, loading, error, retry }.
 * The request is aborted when the component unmounts or the deps change,
 * so a slow response can never overwrite a newer one.
 */
export function useAsync(asyncFn, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null, loading: true });
    asyncFn(controller.signal)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ data: null, error, loading: false });
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
