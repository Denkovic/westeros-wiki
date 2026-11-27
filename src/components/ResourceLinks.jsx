import { useState } from 'react';
import EntityImage from './EntityImage';
import { Link } from 'react-router-dom';
import { useResources } from '../hooks/useResources';
import { characterName, idFromUrl, typeFromUrl } from '../utils/helpers';

const STEP = 24;

function labelFor(type, entry) {
  if (type === 'characters') return characterName(entry) || 'Unnamed';
  return entry.name || 'Unnamed';
}

/**
 * Turns a list of API URLs into links to our own detail pages.
 * Only the visible slice is fetched; "Show more" reveals the next batch,
 * so houses with hundreds of sworn members stay fast.
 */
export default function ResourceLinks({ urls, initial = STEP }) {
  const [visible, setVisible] = useState(initial);
  const shown = urls.slice(0, visible);
  const resolved = useResources(shown);

  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {shown.map((url) => {
          const type = typeFromUrl(url);
          const entry = resolved[url];
          if (entry === undefined) {
            return <li key={url} className="h-8 w-24 animate-pulse rounded-full bg-line motion-reduce:animate-none" aria-hidden="true" />;
          }
          if (entry === null) {
            return <li key={url} className="rounded-full border border-dashed border-line px-3 py-1 text-sm text-ash">Unavailable</li>;
          }
          return (
            <li key={url}>
              <Link
                to={`/${type}/${idFromUrl(url)}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-sm transition-colors hover:border-wine hover:text-wine"
              >
                {(type === 'characters' || type === 'houses') && (
                  <EntityImage type={type} id={idFromUrl(url)} name={labelFor(type, entry)} className="h-9 w-8" />
                )}
                {labelFor(type, entry)}
              </Link>
            </li>
          );
        })}
      </ul>
      {urls.length > visible && (
        <button
          type="button"
          onClick={() => setVisible((n) => n + STEP)}
          className="mt-3 text-sm font-semibold text-wine underline"
        >
          Show more ({urls.length - visible} remaining)
        </button>
      )}
    </div>
  );
}

/** A labelled row of related links; renders nothing when there are none. */
export function Relation({ label, urls, initial }) {
  const list = (urls || []).filter(Boolean);
  if (list.length === 0) return null;
  return (
    <div className="mb-5">
      <h3 className="mb-2 text-base font-semibold text-ash">{label}</h3>
      <ResourceLinks urls={list} initial={initial} />
    </div>
  );
}
