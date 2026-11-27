import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';

/** Back link + visual + title + favourite button, shared by all detail pages. */
export default function DetailHeader({ backTo, backLabel, type, id, title, subtitle, visual }) {
  return (
    <header className="mb-8">
      <Link to={backTo} className="text-sm font-semibold text-ash hover:text-wine">
        &larr; {backLabel}
      </Link>
      <div className={type === 'characters' ? 'portrait-heading' : 'mt-4 flex items-start gap-5'}>
        <div className="shrink-0">{visual}</div>
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1 text-lg text-ash">{subtitle}</p>}
        </div>
        <FavoriteButton type={type} id={id} name={title} className="mt-1" />
      </div>
    </header>
  );
}
