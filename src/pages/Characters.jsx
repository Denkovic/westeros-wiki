import { useMemo } from 'react';
import ListShell from '../components/ListShell';
import SearchBar from '../components/SearchBar';
import SelectFilter from '../components/SelectFilter';
import Pagination from '../components/Pagination';
import { CharacterCard } from '../components/Cards';
import { useCollection } from '../hooks/useCollection';
import { useListParams } from '../hooks/useListParams';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { capitalize, characterName, clean } from '../utils/helpers';

const PAGE_SIZE = 24;
const DEFAULTS = { q: '', gender: '', status: '', culture: '', show: '', sort: 'az', page: '1' };

export default function Characters() {
  useDocumentTitle('Characters');
  const { items, loading, error, retry } = useCollection('characters');
  const params = useListParams(DEFAULTS);

  const q = params.get('q');
  const gender = params.get('gender');
  const status = params.get('status');
  const culture = params.get('culture');
  const show = params.get('show');
  const sort = params.get('sort');
  const page = Math.max(1, Number(params.get('page')) || 1);

  // Only characters that have a name or alias can be shown meaningfully.
  const named = useMemo(() => items.filter((c) => characterName(c)), [items]);

  // Distinct cultures (case-insensitive) for the culture dropdown.
  const cultureOptions = useMemo(() => {
    const seen = new Map();
    named.forEach((c) => {
      const key = c.culture?.trim().toLowerCase();
      if (key) seen.set(key, capitalize(c.culture));
    });
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1])).map(([value, label]) => ({ value, label }));
  }, [named]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const result = named.filter((c) => {
      if (needle) {
        const haystack = [c.name, ...clean(c.aliases), ...clean(c.titles)].join(' ').toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      if (gender && c.gender !== gender) return false;
      if (status === 'alive' && c.died) return false;
      if (status === 'dead' && !c.died) return false;
      if (culture && c.culture?.trim().toLowerCase() !== culture) return false;
      if (show === 'tv' && clean(c.tvSeries).length === 0) return false;
      return true;
    });
    result.sort((a, b) => characterName(a).localeCompare(characterName(b)));
    if (sort === 'za') result.reverse();
    return result;
  }, [named, q, gender, status, culture, show, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <ListShell
      title="Characters"
      intro="Search thousands of people from the novels by name, alias or title, then narrow the list with filters."
      search={<SearchBar value={q} onSearch={(value) => params.update({ q: value })} label="Search characters" placeholder="Search by name, alias or title, e.g. Imp" />}
      filters={
        <>
          <SelectFilter id="gender" label="Gender" value={gender} onChange={(v) => params.update({ gender: v })}
            options={[{ value: '', label: 'Any' }, { value: 'Female', label: 'Female' }, { value: 'Male', label: 'Male' }]} />
          <SelectFilter id="status" label="Status" value={status} onChange={(v) => params.update({ status: v })}
            options={[{ value: '', label: 'Any' }, { value: 'alive', label: 'Alive' }, { value: 'dead', label: 'Deceased' }]} />
          <SelectFilter id="culture" label="Culture" value={culture} onChange={(v) => params.update({ culture: v })}
            options={[{ value: '', label: 'Any culture' }, ...cultureOptions]} />
          <SelectFilter id="show" label="Appearance" value={show} onChange={(v) => params.update({ show: v })}
            options={[{ value: '', label: 'Books and show' }, { value: 'tv', label: 'In the TV show' }]} />
          <SelectFilter id="sort" label="Sort" value={sort} onChange={(v) => params.update({ sort: v })}
            options={[{ value: 'az', label: 'Name A to Z' }, { value: 'za', label: 'Name Z to A' }]} />
        </>
      }
      loading={loading}
      error={error}
      onRetry={retry}
      total={named.length}
      shown={filtered.length}
      noun="characters"
      hasActiveFilters={params.hasActiveFilters}
      onReset={params.reset}
      pagination={
        !loading && <Pagination page={currentPage} totalPages={totalPages} onChange={(p) => params.update({ page: String(p) }, { keepPage: true, replace: false })} />
      }
    >
      {visible.map((character) => (
        <CharacterCard key={character.url} character={character} />
      ))}
    </ListShell>
  );
}
