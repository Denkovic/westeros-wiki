/** Small pure helpers shared across the app. */

/** 'https://.../characters/583' -> '583' */
export const idFromUrl = (url) => url.split('/').filter(Boolean).pop();

/** 'https://.../characters/583' -> 'characters' */
export const typeFromUrl = (url) => url.split('/').filter(Boolean).slice(-2)[0];

/** Many characters only have aliases ("The Imp"), so fall back to those. */
export const characterName = (character) => character.name || character.aliases?.find(Boolean) || '';

/** The API returns [""] for empty arrays, so strip blank values. */
export const clean = (list) => (Array.isArray(list) ? list.filter(Boolean) : []);

export function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** 'northmen ' -> 'Northmen' (the data mixes casing). */
export const capitalize = (text) => (text ? text.trim().charAt(0).toUpperCase() + text.trim().slice(1) : '');

/** Letters shown inside a sigil. Houses use one letter, people use two. */
export function monogram(name, single = false) {
  const words = name
    .replace(/^(House|The)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '?';
  if (single || words.length === 1) return words[0].charAt(0).toUpperCase();
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
}

/** Deterministic number from a string, used to pick stable fallback colours. */
export function hashString(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return hash;
}

/** Heraldic colours for the great houses: [field, charge]. */
const HOUSE_COLOURS = {
  stark: ['#d3d9dd', '#46525c'],
  lannister: ['#8e1b24', '#e3bd52'],
  targaryen: ['#1a1b1d', '#b3202a'],
  baratheon: ['#e3bd52', '#1a1b1d'],
  greyjoy: ['#1d2a30', '#e3bd52'],
  tyrell: ['#2f6b3a', '#e3bd52'],
  martell: ['#d9731e', '#8e1b24'],
  arryn: ['#7fb0d6', '#f2f5f7'],
  tully: ['#2f5f9a', '#c8383f'],
  bolton: ['#8e1b24', '#f0e6dd'],
  frey: ['#5b7ea0', '#e8ecee'],
  tarly: ['#2f6b3a', '#d9c9a3'],
  mormont: ['#2f6b3a', '#1a1b1d'],
  umber: ['#6b4a2b', '#e8ecee'],
};

/** Returns [field, charge] colours for any name: known house, otherwise hashed. */
export function sigilColours(name) {
  const lower = name.toLowerCase();
  const known = Object.keys(HOUSE_COLOURS).find((key) => lower.includes(key));
  if (known) return HOUSE_COLOURS[known];
  const hue = hashString(name) % 360;
  return [`hsl(${hue} 32% 30%)`, `hsl(${hue} 45% 88%)`];
}

/** App route for an API resource. */
export const detailPath = (type, id) => `/${type}/${id}`;

export const TYPE_LABELS = { books: 'Book', characters: 'Character', houses: 'House' };
