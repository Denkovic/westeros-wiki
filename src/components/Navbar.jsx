import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/books', label: 'Books' },
  { to: '/characters', label: 'Characters' },
  { to: '/houses', label: 'Houses' },
  { to: '/map', label: 'Map' },
  { to: '/swords', label: 'Swords' },
  { to: '/dragons', label: 'Dragons' },
];

/** Top navigation with a collapsible menu on small screens. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();

  const linkClass = ({ isActive }) =>
    `block border-b-2 py-2 transition-colors lg:py-1 ${
      isActive ? 'border-brass-light text-frost' : 'border-transparent text-frost/70 hover:text-frost'
    }`;

  return (
    <header className="bg-iron text-frost">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3" aria-label="Main">
        <Link to="/" className="font-display text-xl font-bold tracking-wide" onClick={() => setOpen(false)}>
          Westeros Wiki
        </Link>

        <button
          type="button"
          className="rounded-sm border border-frost/30 px-3 py-1 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <ul id="nav-links" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7`}>
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={linkClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/favorites" className={linkClass} onClick={() => setOpen(false)}>
              Favorites
              {favorites.length > 0 && (
                <span className="ml-2 rounded-full bg-brass-light px-2 py-0.5 text-xs font-semibold text-iron">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
