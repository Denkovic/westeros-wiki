import { readJSON, writeJSON } from './storage';

const KEY = 'got-wiki:recent';
const MAX_ITEMS = 8;

/** Entries the visitor opened most recently, newest first. */
export const getRecent = () => readJSON(KEY, []);

export function pushRecent(item) {
  const key = `${item.type}/${item.id}`;
  const rest = getRecent().filter((entry) => `${entry.type}/${entry.id}` !== key);
  writeJSON(KEY, [item, ...rest].slice(0, MAX_ITEMS));
}
