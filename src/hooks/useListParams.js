import { useSearchParams } from 'react-router-dom';

/**
 * Keeps list state (search text, filters, sort, page) in the URL query string.
 * Benefits: the browser back button works, pages can be bookmarked or shared,
 * and a refresh keeps the current view.
 *
 * `defaults` maps each key to its default value; defaults are not written
 * to the URL to keep links short.
 */
export function useListParams(defaults) {
  const [params, setParams] = useSearchParams();

  const get = (key) => params.get(key) ?? defaults[key] ?? '';

  /** Change one or more params. Changing a filter resets the page. */
  const update = (changes, { keepPage = false, replace = true } = {}) => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        Object.entries(changes).forEach(([key, value]) => {
          if (value === '' || value == null || value === defaults[key]) next.delete(key);
          else next.set(key, value);
        });
        if (!keepPage) next.delete('page');
        return next;
      },
      { replace },
    );
  };

  const reset = () => setParams({}, { replace: true });

  const hasActiveFilters = [...params.keys()].some((key) => key !== 'page');

  return { get, update, reset, hasActiveFilters };
}
