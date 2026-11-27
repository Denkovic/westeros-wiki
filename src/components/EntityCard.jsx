import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';

/**
 * Generic list card: a sigil/visual on the left, text on the right.
 * The title link is stretched over the whole card so the entire card is
 * clickable, while the favourite button stays independently clickable.
 */
export default function EntityCard({ type, id, name, visual, lines = [], badge }) {
  return (
    <article className="group relative flex gap-4 border border-line bg-paper p-4 transition-colors hover:border-brass-light">
      <div className="shrink-0">{visual}</div>
      <div className="min-w-0 flex-1">
        <h3 className="pr-10 text-lg font-bold leading-snug">
          <Link to={`/${type}/${id}`} className="after:absolute after:inset-0 group-hover:text-wine">
            {name}
          </Link>
        </h3>
        {lines.filter(Boolean).map((line) => (
          <p key={line} className="truncate text-sm text-ash">{line}</p>
        ))}
        {badge && (
          <span className="mt-2 inline-block rounded-full bg-iron px-2.5 py-0.5 text-xs font-semibold text-frost">{badge}</span>
        )}
      </div>
      <FavoriteButton type={type} id={id} name={name} className="absolute right-3 top-3 z-10" />
    </article>
  );
}
