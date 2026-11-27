import { useState } from 'react';
import media from '../media.json';
import Sigil from './Sigil';

const captions = { tv: 'TV portrait', art: 'Book-world illustration', sigil: 'House arms' };

export default function EntityImage({ type, id, name, className = 'h-20 w-16', credit = false }) {
  const item = media[type]?.[id];
  const [failedPath, setFailedPath] = useState('');
  const path = `${import.meta.env.BASE_URL}media/${type}/${id}.webp`;
  if (!item || failedPath === path) {
    return <Sigil name={name} single={type === 'houses'} className={className} />;
  }
  const caption = captions[item.kind];
  const img = (
    <img src={path} alt={`${name} — ${caption}`} loading={credit ? 'eager' : 'lazy'}
      onError={() => setFailedPath(path)}
      className={`${className} shrink-0 object-contain object-center`} />
  );
  return credit ? (
    <figure className={type === 'characters' ? 'text-center' : 'w-min'}>
      {img}
      <figcaption className="mt-1 text-xs text-ash">
        <a href={item.source} target="_blank" rel="noreferrer" className="underline">{caption}</a>
      </figcaption>
    </figure>
  ) : img;
}
