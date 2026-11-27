import { useMemo } from 'react';
import ListShell from '../components/ListShell';
import SearchBar from '../components/SearchBar';
import SelectFilter from '../components/SelectFilter';
import Pagination from '../components/Pagination';
import { BookCard } from '../components/Cards';
import { useCollection } from '../hooks/useCollection';
import { useListParams } from '../hooks/useListParams';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PAGE_SIZE = 12;
const DEFAULTS = { q: '', type: '', sort: 'oldest', page: '1' };

export default function Books() {
  useDocumentTitle('Books');
  const { items, loading, error, retry } = useCollection('books');
  const params = useListParams(DEFAULTS);

  const q = params.get('q');
  const mediaType = params.get('type');
  const sort = params.get('sort');
  const page = Math.max(1, Number(params.get('page')) || 1);

  const typeOptions = useMemo(
    () => [...new Set(items.map((b) => b.mediaType).filter(Boolean))].sort().map((t) => ({ value: t, label: t })),
    [items],
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const result = items.filter((b) => {
      if (needle && ![b.name, ...(b.authors || [])].join(' ').toLowerCase().includes(needle)) return false;
      if (mediaType && b.mediaType !== mediaType) return false;
      return true;
    });
    result.sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name);
      const diff = new Date(a.released) - new Date(b.released);
      return sort === 'newest' ? -diff : diff;
    });
    return result;
  }, [items, q, mediaType, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <ListShell
      title="Books"
      intro="The novels and novellas of A Song of Ice and Fire, plus the companion stories set in the same world."
      search={<SearchBar value={q} onSearch={(value) => params.update({ q: value })} label="Search books" placeholder="Search by title or author" />}
      filters={
        <>
          <SelectFilter id="type" label="Format" value={mediaType} onChange={(v) => params.update({ type: v })}
            options={[{ value: '', label: 'All formats' }, ...typeOptions]} />
          <SelectFilter id="sort" label="Sort" value={sort} onChange={(v) => params.update({ sort: v })}
            options={[{ value: 'oldest', label: 'Oldest first' }, { value: 'newest', label: 'Newest first' }, { value: 'az', label: 'Title A to Z' }]} />
        </>
      }
      loading={loading}
      error={error}
      onRetry={retry}
      total={items.length}
      shown={filtered.length}
      noun="books"
      hasActiveFilters={params.hasActiveFilters}
      onReset={params.reset}
      pagination={
        !loading && <Pagination page={currentPage} totalPages={totalPages} onChange={(p) => params.update({ page: String(p) }, { keepPage: true, replace: false })} />
      }
    >
      {visible.map((book) => (
        <BookCard key={book.url} book={book} />
      ))}
    </ListShell>
  );
}
