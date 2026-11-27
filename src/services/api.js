/**
 * API layer for An API of Ice and Fire (https://anapioficeandfire.com).
 * Every network call in the app goes through this file, so components never
 * call fetch directly.
 */
const BASE_URL = 'https://anapioficeandfire.com/api';
const PAGE_SIZE = 50; // the API's maximum page size
const STORAGE_PREFIX = 'got-wiki:v1:';

// How many pages are requested in parallel while loading a whole collection.
const PARALLEL_PAGES = { books: 1, houses: 5, characters: 6 };

/** In-memory cache: full resource URL -> parsed JSON. Avoids repeated requests. */
const memoryCache = new Map();

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** fetch wrapper: JSON parsing, readable errors and one automatic retry. */
async function request(url, { signal, retries = 1 } = {}) {
  try {
    const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
    if (response.status === 404) throw new ApiError('We could not find that entry.', 404);
    if (!response.ok) throw new ApiError(`The API answered with status ${response.status}.`, response.status);
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    const retryable = !(error instanceof ApiError) || error.status >= 500;
    if (retryable && retries > 0) {
      await sleep(600);
      return request(url, { signal, retries: retries - 1 });
    }
    if (error instanceof ApiError) throw error;
    throw new ApiError('Could not reach the API. Check your connection and try again.');
  }
}

/** Fetch any resource by its full URL (the API links related items this way). */
export async function getByUrl(url, { signal } = {}) {
  if (memoryCache.has(url)) return memoryCache.get(url);
  const data = await request(url, { signal });
  memoryCache.set(url, data);
  return data;
}

/** Fetch one entry, e.g. getEntry('characters', 583). */
export function getEntry(type, id, options) {
  return getByUrl(`${BASE_URL}/${type}/${id}`, options);
}

/** Synchronous cache lookup, used to show related names without a new request. */
export const getCached = (url) => memoryCache.get(url);

function readStored(type) {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + type);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStored(type, items) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + type, JSON.stringify(items));
  } catch {
    /* storage full or unavailable: the app still works, it just refetches */
  }
}

/**
 * Load every page of a collection ('books', 'characters' or 'houses').
 *
 * The API only supports exact-match filters, so to offer real text search the
 * whole collection is loaded once (in parallel batches), reported progressively
 * through onProgress, and then cached for the browser session.
 */
export async function fetchCollection(type, { signal, onProgress } = {}) {
  const stored = readStored(type);
  if (stored) {
    stored.forEach((item) => memoryCache.set(item.url, item));
    return stored;
  }

  const batchSize = PARALLEL_PAGES[type] ?? 4;
  const all = [];
  let nextPage = 1;
  let finished = false;

  while (!finished) {
    const pages = Array.from({ length: batchSize }, (_, i) => nextPage + i);
    const results = await Promise.all(
      pages.map((page) => request(`${BASE_URL}/${type}?page=${page}&pageSize=${PAGE_SIZE}`, { signal })),
    );
    for (const items of results) {
      all.push(...items);
      if (items.length < PAGE_SIZE) finished = true; // a short page is the last page
    }
    nextPage += batchSize;
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    if (!finished) onProgress?.([...all]);
  }

  all.forEach((item) => memoryCache.set(item.url, item));
  writeStored(type, all);
  return all;
}

/** Characters shown on the home page. The data itself still comes from the API. */
const FEATURED_CHARACTER_IDS = [583, 1052, 1303, 148, 238, 339, 529, 957];

export async function getFeaturedCharacters({ signal } = {}) {
  const results = await Promise.allSettled(
    FEATURED_CHARACTER_IDS.map((id) => getEntry('characters', id, { signal })),
  );
  const found = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
  if (found.length === 0) throw new ApiError('Could not load featured characters.');
  return found;
}

/** Pick random character ids until one has a name or alias. */
export async function getRandomCharacter({ signal } = {}) {
  const TOTAL_CHARACTERS = 2134;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const id = Math.floor(Math.random() * TOTAL_CHARACTERS) + 1;
    try {
      const character = await getEntry('characters', id, { signal });
      if (character.name || character.aliases?.some(Boolean)) return { id, character };
    } catch (error) {
      if (error.name === 'AbortError') throw error;
    }
  }
  throw new ApiError('Could not find a random character. Please try again.');
}
