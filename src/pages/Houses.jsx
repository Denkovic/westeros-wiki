import { useMemo } from 'react';
import ListShell from '../components/ListShell';
import SearchBar from '../components/SearchBar';
import SelectFilter from '../components/SelectFilter';
import Pagination from '../components/Pagination';
import { HouseCard } from '../components/Cards';
import { useCollection } from '../hooks/useCollection';
import { useListParams } from '../hooks/useListParams';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PAGE_SIZE = 24;
const DEFAULTS = { q: '', region: '', status: '', sort: 'az', page: '1' };

export default function Houses() {
  useDocumentTitle('Houses');
  const { items, loading, error, retry } = useCollection('houses');
  const params = useListParams(DEFAULTS);

  const q = params.get('q');
  const region = params.get('region');
  const status = params.get('status');
  const sort = params.get('sort');
  const page = Math.max(1, Number(params.get('page')) || 1);

  const regionOptions = useMemo(
    () => [...new Set(items.map((h) => h.region).filter(Boolean))].sort().map((r) => ({ value: r, label: r })),
    [items],
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const result = items.filter((h) => {
      if (needle && ![h.name, h.words, h.region].join(' ').toLowerCase().includes(needle)) return false;
      if (region && h.region !== region) return false;
      if (status === 'active' && h.diedOut) return false;
      if (status === 'extinct' && !h.diedOut) return false;
      return true;
    });
    result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') result.reverse();
    return result;
  }, [items, q, region, status, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <ListShell
      title="Noble houses"
      intro="Every house in the books, from the great houses to small holdfasts. Filter by region or by whether the line still lives."
      search={<SearchBar value={q} onSearch={(value) => params.update({ q: value })} label="Search houses" placeholder="Search by name, words or region, e.g. Winter is Coming" />}
      filters={
        <>
          <SelectFilter id="region" label="Region" value={region} onChange={(v) => params.update({ region: v })}
            options={[{ value: '', label: 'All regions' }, ...regionOptions]} />
          <SelectFilter id="status" label="Line" value={status} onChange={(v) => params.update({ status: v })}
            options={[{ value: '', label: 'Any' }, { value: 'active', label: 'Still living' }, { value: 'extinct', label: 'Extinct' }]} />
          <SelectFilter id="sort" label="Sort" value={sort} onChange={(v) => params.update({ sort: v })}
            options={[{ value: 'az', label: 'Name A to Z' }, { value: 'za', label: 'Name Z to A' }]} />
        </>
      }
      loading={loading}
      error={error}
      onRetry={retry}
      total={items.length}
      shown={filtered.length}
      noun="houses"
      hasActiveFilters={params.hasActiveFilters}
      onReset={params.reset}
      pagination={
        !loading && <Pagination page={currentPage} totalPages={totalPages} onChange={(p) => params.update({ page: String(p) }, { keepPage: true, replace: false })} />
      }
    >
      {visible.map((house) => (
        <HouseCard key={house.url} house={house} />
      ))}
    </ListShell>
  );
}
