import { useFavorites } from '../hooks/useFavorites';

/** Heart toggle. Works for any entry: { type, id, name }. */
export default function FavoriteButton({ type, id, name, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(type, id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite({ type, id, name })}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
        active
          ? 'border-wine bg-[#683843] text-frost'
          : 'border-line bg-paper text-ash hover:border-wine hover:text-wine'
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21s-7-4.6-9.5-9C.9 8.8 2.6 5 6.2 5c2.1 0 3.6 1.2 4.4 2.6h.8C12.2 6.2 13.7 5 15.8 5 19.4 5 21.1 8.8 19.5 12 17 16.4 12 21 12 21z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
