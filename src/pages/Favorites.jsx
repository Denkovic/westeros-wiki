import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import FavoriteButton from '../components/FavoriteButton';
import EntityImage from '../components/EntityImage';
import { useFavorites } from '../hooks/useFavorites';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { TYPE_LABELS } from '../utils/helpers';

const GROUPS = [
  { type: 'characters', title: 'Characters' },
  { type: 'houses', title: 'Houses' },
  { type: 'books', title: 'Books' },
];

export default function Favorites() {
  useDocumentTitle('Favorites');
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold">Favorites</h1>
          <p className="mt-2 text-ash">Entries you saved are stored in this browser.</p>
        </div>
        {favorites.length > 0 && (
          <button type="button" onClick={clearFavorites} className="rounded-sm border border-line px-4 py-2 font-semibold hover:border-wine hover:text-wine">
            Remove all
          </button>
        )}
      </header>

      {favorites.length === 0 ? (
        <EmptyState title="Nothing saved yet">
          Tap the heart on any character, house or book. Start with the{' '}
          <Link to="/characters" className="font-semibold text-wine underline">characters</Link> or the{' '}
          <Link to="/houses" className="font-semibold text-wine underline">houses</Link>.
        </EmptyState>
      ) : (
        <div className="space-y-10">
          {GROUPS.map(({ type, title }) => {
            const items = favorites.filter((f) => f.type === type);
            if (items.length === 0) return null;
            return (
              <section key={type} aria-labelledby={`fav-${type}`}>
                <h2 id={`fav-${type}`} className="mb-4 text-xl font-bold">{title} ({items.length})</h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <li key={item.id} className="relative flex items-center gap-4 border border-line bg-paper p-4 hover:border-brass-light">
                      <EntityImage name={item.name} type={type} id={item.id} className="h-12 w-10" />
                      <div className="min-w-0 flex-1 pr-10">
                        <Link to={`/${item.type}/${item.id}`} className="font-bold after:absolute after:inset-0 hover:text-wine">
                          {item.name}
                        </Link>
                        <p className="text-sm text-ash">{TYPE_LABELS[type]}</p>
                      </div>
                      <FavoriteButton type={item.type} id={item.id} name={item.name} className="absolute right-3 top-3 z-10" />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
