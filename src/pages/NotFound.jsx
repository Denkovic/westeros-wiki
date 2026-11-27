import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className="mx-auto max-w-2xl px-4 pt-20 text-center">
      <p className="font-display text-7xl font-bold text-wine">404</p>
      <h1 className="mt-4 text-3xl font-bold">This road leads nowhere</h1>
      <p className="mt-3 text-ash">The page you asked for does not exist. Head back to a section that does.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-sm bg-iron px-5 py-2.5 font-semibold text-frost hover:bg-[#683843]">Go home</Link>
        <Link to="/characters" className="rounded-sm border border-line px-5 py-2.5 font-semibold hover:border-brass-light">Browse characters</Link>
      </div>
    </div>
  );
}
