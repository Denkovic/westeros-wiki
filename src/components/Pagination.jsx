/** Builds [1, '…', 4, 5, 6, '…', 20] style page lists. */
function pageList(page, total) {
  const wanted = new Set([1, total, page - 1, page, page + 1]);
  const pages = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const result = [];
  pages.forEach((p, index) => {
    if (index > 0 && p - pages[index - 1] > 1) result.push('gap');
    result.push(p);
  });
  return result;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const go = (target) => {
    onChange(target);
    window.scrollTo({ top: 0 });
  };

  const buttonClass = 'min-w-10 rounded-sm border px-3 py-2 text-sm font-semibold transition-colors';

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button type="button" onClick={() => go(page - 1)} disabled={page === 1} className={`${buttonClass} border-line bg-paper hover:border-brass-light disabled:opacity-40`}>
        Previous
      </button>
      {pageList(page, totalPages).map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-ash" aria-hidden="true">&hellip;</span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => go(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={`${buttonClass} ${item === page ? 'border-iron bg-iron text-frost' : 'border-line bg-paper hover:border-brass-light'}`}
          >
            {item}
          </button>
        ),
      )}
      <button type="button" onClick={() => go(page + 1)} disabled={page === totalPages} className={`${buttonClass} border-line bg-paper hover:border-brass-light disabled:opacity-40`}>
        Next
      </button>
    </nav>
  );
}
