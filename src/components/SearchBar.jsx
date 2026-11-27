import { useEffect, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

/**
 * Debounced text search. `value` is the committed value (from the URL),
 * `onSearch` is called 300 ms after the visitor stops typing.
 */
export default function SearchBar({ value, onSearch, label, placeholder }) {
  const [text, setText] = useState(value);
  const debounced = useDebounce(text, 300);

  // Push the debounced text up (only when it really changed).
  useEffect(() => {
    if (debounced !== value) onSearch(debounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  // Follow external changes, e.g. "Reset filters" or the back button.
  useEffect(() => {
    setText(value);
  }, [value]);

  return (
    <div role="search" className="relative">
      <label htmlFor="list-search" className="sr-only">{label}</label>
      <input
        id="list-search"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-sm border border-line bg-paper px-4 py-2.5 pr-10 placeholder:text-ash/70"
      />
      {text && (
        <button
          type="button"
          onClick={() => setText('')}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-2 text-xl leading-none text-ash hover:text-wine"
        >
          &times;
        </button>
      )}
    </div>
  );
}
