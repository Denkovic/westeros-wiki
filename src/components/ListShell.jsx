import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';
import { SkeletonGrid } from './Skeletons';

/**
 * Shared layout for the three listing pages: heading, search, filters,
 * status line, results grid, pagination. Each page only supplies the
 * data-specific parts, which avoids repeating this structure three times.
 */
export default function ListShell({
  title,
  intro,
  search,
  filters,
  loading,
  error,
  onRetry,
  total,
  shown,
  noun,
  hasActiveFilters,
  onReset,
  children,
  pagination,
}) {
  const hasItems = total > 0;
  const fatal = error && !hasItems;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="mt-2 text-ash">{intro}</p>
      </header>

      <div className="mb-6 space-y-4">
        {search}
        <div className="flex flex-wrap items-end gap-4">
          {filters}
          {hasActiveFilters && (
            <button type="button" onClick={onReset} className="rounded-sm border border-line px-4 py-2 font-semibold hover:border-wine hover:text-wine">
              Reset filters
            </button>
          )}
        </div>
      </div>

      {fatal ? (
        <ErrorMessage title={`Failed to load ${noun}`} message={error.message} onRetry={onRetry} />
      ) : (
        <>
          <p className="mb-4 text-sm text-ash" role="status" aria-live="polite">
            {loading
              ? `Loading ${noun}… ${total > 0 ? `${total} fetched so far` : ''}`
              : `Showing ${shown} of ${total} ${noun}`}
          </p>
          {error && (
            <div className="mb-4">
              <ErrorMessage title="Some entries could not be loaded" message={error.message} onRetry={onRetry} />
            </div>
          )}
          {loading && total === 0 ? (
            <SkeletonGrid />
          ) : shown === 0 && !loading ? (
            <EmptyState title={`No ${noun} match your search`}>
              Try a different spelling or{' '}
              <button type="button" onClick={onReset} className="font-semibold text-wine underline">clear the filters</button>.
            </EmptyState>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
          )}
          {pagination}
        </>
      )}
    </div>
  );
}
