import { useEffect } from 'react';

/** Sets the browser tab title, e.g. "Jon Snow | Westeros Wiki". */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Westeros Wiki` : 'Westeros Wiki';
  }, [title]);
}
