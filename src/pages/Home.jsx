import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Section from '../components/Section';
import EntityImage from '../components/EntityImage';
import ErrorMessage from '../components/ErrorMessage';
import { CharacterCard } from '../components/Cards';
import { SkeletonGrid } from '../components/Skeletons';
import { useAsync } from '../hooks/useAsync';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getFeaturedCharacters, getRandomCharacter } from '../services/api';
import { getRecent } from '../utils/recent';
import { TYPE_LABELS } from '../utils/helpers';

const GREAT_HOUSES = [
  [362, 'Stark', 'Winterfell'], [229, 'Lannister', 'Casterly Rock'], [378, 'Targaryen', 'Dragonstone'],
  [17, 'Baratheon', "Storm’s End"], [169, 'Greyjoy', 'Pyke'], [398, 'Tyrell', 'Highgarden'],
  [285, 'Martell', 'Sunspear'], [7, 'Arryn', 'The Eyrie'], [395, 'Tully', 'Riverrun'],
];

export default function Home() {
  useDocumentTitle('');
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [rolling, setRolling] = useState(false);
  const [randomError, setRandomError] = useState('');
  const featured = useAsync((signal) => getFeaturedCharacters({ signal }), []);
  const recent = getRecent();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/characters${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  const handleRandom = async () => {
    setRolling(true);
    setRandomError('');
    try {
      const { id } = await getRandomCharacter();
      navigate(`/characters/${id}`);
    } catch (error) {
      setRandomError(error.message);
      setRolling(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="pt-6 sm:pt-9">
        <h1 className="mb-5 text-center text-3xl font-bold sm:text-5xl">The Nine Great Houses</h1>
        <nav aria-label="The nine great houses" className="house-grid">
          {GREAT_HOUSES.map(([id, name, seat]) => (
            <Link className="house-banner" key={id} to={`/houses/${id}`}>
              <EntityImage type="houses" id={id} name={`House ${name}`} className="house-arms" />
              <strong className="font-display">{name}</strong>
              <span className="text-xs text-ash sm:text-sm">{seat}</span>
            </Link>
          ))}
        </nav>
      </section>
      <section className="mt-8 pb-5">
        <h2 className="text-2xl font-bold">Explore Westeros</h2>
        <p className="mt-2 text-ash">Explore the people, houses and books of A Song of Ice and Fire.</p>
        <nav aria-label="Explore the world" className="mt-4 flex flex-wrap gap-4 text-brass-light underline"><Link to="/map">World map</Link><Link to="/swords">Famous swords</Link><Link to="/dragons">Dragons and riders</Link></nav>
        <form onSubmit={handleSearch} className="mt-7 flex max-w-xl gap-2" role="search">
          <label htmlFor="home-search" className="sr-only">Search characters</label>
          <input
            id="home-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search characters, e.g. Tyrion"
            className="min-w-0 flex-1 rounded-sm border border-line bg-paper px-4 py-2.5"
          />
          <button type="submit" className="rounded-sm bg-iron px-5 py-2.5 font-semibold text-frost hover:bg-[#683843]">Search</button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleRandom}
            disabled={rolling}
            className="rounded-sm border border-iron px-4 py-2 font-semibold hover:bg-iron hover:text-frost disabled:opacity-60"
          >
            {rolling ? 'Sending a raven…' : 'Show me a random character'}
          </button>
          {randomError && <span role="alert" className="text-sm text-wine">{randomError}</span>}
        </div>
      </section>

      <Section title="Characters to start with" className="mt-6">
        {featured.loading && <SkeletonGrid count={6} />}
        {featured.error && <ErrorMessage message={featured.error.message} onRetry={featured.retry} />}
        {featured.data && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.data.map((character) => (
              <CharacterCard key={character.url} character={character} />
            ))}
          </div>
        )}
      </Section>

      {recent.length > 0 && (
        <Section title="Pick up where you left off" className="mt-12">
          <ul className="flex flex-wrap gap-3">
            {recent.map((item) => (
              <li key={`${item.type}/${item.id}`}>
                <Link
                  to={`/${item.type}/${item.id}`}
                  className="flex items-center gap-3 border border-line bg-paper px-3 py-2 hover:border-brass-light"
                >
                  <EntityImage name={item.name} type={item.type} id={item.id} className="h-8 w-7" />
                  <span>
                    <span className="block font-semibold leading-tight">{item.name}</span>
                    <span className="text-xs text-ash">{TYPE_LABELS[item.type]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
