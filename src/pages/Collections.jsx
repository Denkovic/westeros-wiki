import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import swords from '../data/swords.json';
import dragons from '../data/dragons.json';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Section from '../components/Section';
import NotFound from './NotFound';

const catalogs = {
  swords: { title: 'Swords', items: swords, subtitle: 'Trace the great blades through the hands and houses that held them.' },
  dragons: { title: 'Dragons', items: dragons, subtitle: 'Explore the dragons of the novels, histories and legends, from the Freehold to Meereen.' }
};

function People({ people }) {
  return <ul className="lore-people">{people.map(person =>
    <li key={person.url}>
      {person.photo && <img src={person.photo} alt={person.name} loading="lazy" />}
      {person.id ? <Link to={`/characters/${person.id}`}>{person.name}</Link> :
        <a href={person.url} target="_blank" rel="noreferrer">{person.name}</a>}
    </li>)}</ul>;
}

function Details({ item, type }) {
  const sword = type === 'swords';
  return <>
    <Link className="text-sm text-ash hover:text-wine" to={'/' + type}>← All {type}</Link>
    <div className="lore-profile">
      <figure>
        <img className="lore-plate" src={item.image} alt={item.name} />
        <figcaption className="mt-2 text-center text-xs text-ash">{item.credit ?
          <a href={item.credit} target="_blank" rel="noreferrer" className="underline">Image source and credits</a> :
          'Original AI-assisted illustration · imagined reconstruction'}</figcaption>
      </figure>
      <div>
        <p className="mb-2 text-brass-light">{sword ? item.material : item.era}</p>
        <h1 className="mb-6 text-4xl font-bold sm:text-5xl">{item.name}</h1>
        <dl className="space-y-3">
          {sword && <><dt>House or affiliation</dt><dd className="flex flex-wrap gap-x-3">{item.affiliations.map(({name, id}) =>
            id ? <Link key={name} className="underline" to={`/houses/${id}`}>{name}</Link> : <span key={name}>{name}</span>)}</dd><dt>Last known wielder</dt><dd>{item.last}</dd></>}
          <dt>{sword ? 'Last known disposition' : 'Last recorded fate'}</dt><dd>{item.fate}</dd>
        </dl>
      </div>
    </div>
    <div className="space-y-8">
      {!sword && <Section title="Appearance"><p className="reading">{item.appearance}</p></Section>}
      <Section title="History"><p className="reading">{item.history}</p></Section>
      {sword ? <Section title="Known bearers"><ol className="list-decimal space-y-1 pl-6">{item.bearers.map((name, i) => <li key={i}>{name}</li>)}</ol></Section> :
        <Section title="Recorded riders">
          {item.riders.length > 0 ? <People people={item.riders} /> : <p>{item.riderNote || 'No recorded rider.'}</p>}
          {item.bonded && <><h3 className="my-3 font-semibold">Bonded before ever riding</h3><People people={item.bonded} /></>}
        </Section>}
      <a className="inline-block text-sm text-ash underline" href={item.source} target="_blank" rel="noreferrer">Read the source account at A Wiki of Ice and Fire</a>
    </div>
  </>;
}

export default function Collections({ type }) {
  const { id } = useParams();
  const { title, items, subtitle } = catalogs[type];
  const [search, setSearch] = useState('');
  const item = items.find(entry => entry.id === id);
  useDocumentTitle(item?.name || title);
  if (id && !item) return <NotFound />;
  const terms = search.trim().toLowerCase();
  const shown = items.filter(entry => [entry.name, entry.house, entry.era, ...(entry.bearers || []),
    ...(entry.riders || []).map(person => person.name), ...(entry.bonded || []).map(person => person.name)]
    .filter(Boolean).join(' ').toLowerCase().includes(terms));
  return <div className="mx-auto max-w-6xl px-4 pt-8">{item ? <Details type={type} item={item} /> : <>
    <h1 className="text-4xl font-bold">{title}</h1><p className="mt-2 text-ash">{subtitle}</p>
    <label className="mt-6 block max-w-lg">Search by {type === 'swords' ? 'sword, house or bearer' : 'dragon, rider or era'}
      <input className="mt-1 block w-full rounded border border-line bg-paper px-3 py-2" type="search" value={search} onChange={event => setSearch(event.target.value)} />
    </label>
    <p className="my-4 text-sm text-ash" role="status">{shown.length} {type}</p>
    <div className="lore-grid">{shown.map(entry => <Link key={entry.id} to={`/${type}/${entry.id}`} className="lore-card">
      <img src={entry.image} loading="lazy" alt="" />
      <div className="p-4"><h2 className="text-xl font-bold">{entry.name}</h2><p className="mt-1 text-sm text-ash">{entry.house || entry.era}</p></div>
    </Link>)}</div>
    {!shown.length && <button onClick={() => setSearch('')} className="mt-4 underline">Clear search</button>}
  </>}</div>;
}
