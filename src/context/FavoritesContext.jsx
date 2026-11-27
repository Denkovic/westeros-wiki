import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { readJSON, writeJSON } from '../utils/storage';

const STORAGE_KEY = 'got-wiki:favorites';

export const FavoritesContext = createContext(null);

/**
 * Keeps the favourites list in one place so the navbar badge, the heart
 * buttons and the Favorites page always agree. Persisted in localStorage.
 * An item looks like { type: 'characters', id: '583', name: 'Jon Snow' }.
 */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readJSON(STORAGE_KEY, []));

  useEffect(() => {
    writeJSON(STORAGE_KEY, favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (type, id) => favorites.some((item) => item.type === type && String(item.id) === String(id)),
    [favorites],
  );

  const toggleFavorite = useCallback((item) => {
    setFavorites((current) => {
      const exists = current.some((f) => f.type === item.type && String(f.id) === String(item.id));
      return exists
        ? current.filter((f) => !(f.type === item.type && String(f.id) === String(item.id)))
        : [...current, { type: item.type, id: String(item.id), name: item.name }];
    });
  }, []);

  const clearFavorites = useCallback(() => setFavorites([]), []);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, clearFavorites }),
    [favorites, isFavorite, toggleFavorite, clearFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
