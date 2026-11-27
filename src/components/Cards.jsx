import EntityCard from './EntityCard';
import EntityImage from './EntityImage';
import { capitalize, characterName, clean, formatDate, hashString, idFromUrl } from '../utils/helpers';

export function CharacterCard({ character }) {
  const name = characterName(character);
  const alias = clean(character.aliases).find((a) => a !== name);
  const onTv = clean(character.tvSeries).length > 0;
  return (
    <EntityCard
      type="characters"
      id={idFromUrl(character.url)}
      name={name}
      visual={<EntityImage type="characters" id={idFromUrl(character.url)} name={name} className="h-28 w-20" />}
      lines={[alias, capitalize(character.culture), character.died ? 'Deceased' : null]}
      badge={onTv ? 'In the TV show' : null}
    />
  );
}

export function HouseCard({ house }) {
  return (
    <EntityCard
      type="houses"
      id={idFromUrl(house.url)}
      name={house.name}
      visual={<EntityImage type="houses" id={idFromUrl(house.url)} name={house.name} />}
      lines={[house.region, house.words ? `“${house.words.replace(/[“”"]/g, '')}”` : null]}
      badge={house.diedOut ? 'Extinct' : null}
    />
  );
}

/** Books have no cover art in the API, so a coloured spine stands in. */
function BookSpine({ name }) {
  const hue = hashString(name) % 360;
  return (
    <div
      className="flex h-14 w-12 items-end justify-center border-l-4 pb-1.5 font-display text-xs font-bold text-frost"
      style={{ backgroundColor: `hsl(${hue} 30% 26%)`, borderColor: `hsl(${hue} 45% 62%)` }}
      aria-hidden="true"
    >
      {name.charAt(0)}
    </div>
  );
}

export function BookCard({ book }) {
  return (
    <EntityCard
      type="books"
      id={idFromUrl(book.url)}
      name={book.name}
      visual={<BookSpine name={book.name} />}
      lines={[clean(book.authors).join(', '), formatDate(book.released), book.numberOfPages ? `${book.numberOfPages} pages` : null]}
    />
  );
}
