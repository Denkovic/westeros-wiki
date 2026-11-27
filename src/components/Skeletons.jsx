/** Placeholder cards shown while a list loads. */
export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex gap-4 border border-line bg-paper p-4">
          <div className="h-14 w-12 animate-pulse bg-line motion-reduce:animate-none" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-3/4 animate-pulse bg-line motion-reduce:animate-none" />
            <div className="h-3 w-1/2 animate-pulse bg-line motion-reduce:animate-none" />
            <div className="h-3 w-2/3 animate-pulse bg-line motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="flex items-center gap-5">
        <div className="h-24 w-20 animate-pulse bg-line motion-reduce:animate-none" />
        <div className="flex-1 space-y-3">
          <div className="h-8 w-2/3 animate-pulse bg-line motion-reduce:animate-none" />
          <div className="h-4 w-1/3 animate-pulse bg-line motion-reduce:animate-none" />
        </div>
      </div>
      <div className="h-40 animate-pulse bg-line motion-reduce:animate-none" />
    </div>
  );
}
