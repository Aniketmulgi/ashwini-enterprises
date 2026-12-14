export default function Loading() {
  return (
    <div className="min-h-screen bg-alabaster text-ink flex flex-col">
      {/* Top Progress Shimmer */}
      <div className="h-1 w-full bg-sand overflow-hidden">
        <div className="h-full w-1/3 bg-teal animate-pulse" />
      </div>

      {/* Navbar Skeleton */}
      <div className="border-b border-sand-dark bg-alabaster/95 h-16 sm:h-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-sand animate-pulse" />
            <div className="space-y-2">
              <div className="w-40 h-5 rounded bg-sand animate-pulse" />
              <div className="w-28 h-3 rounded bg-sand animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 h-9 rounded-lg bg-sand animate-pulse" />
            <div className="w-24 h-9 rounded-lg bg-teal/20 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Cover Hero Skeleton */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="w-48 h-4 rounded bg-sand animate-pulse" />
            <div className="space-y-3">
              <div className="w-full h-10 rounded bg-sand animate-pulse" />
              <div className="w-4/5 h-10 rounded bg-sand animate-pulse" />
            </div>
            <div className="w-3/4 h-5 rounded bg-sand animate-pulse" />
            <div className="flex gap-3 pt-2">
              <div className="w-52 h-12 rounded-xl bg-teal/20 animate-pulse" />
              <div className="w-44 h-12 rounded-xl bg-sand animate-pulse" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-2xl bg-sand animate-pulse border border-sand-dark" />
          </div>
        </div>

        {/* Loading Status Label */}
        <div className="mt-12 flex items-center justify-center gap-3 text-xs font-mono uppercase tracking-widest text-ink-muted">
          <span className="w-2.5 h-2.5 rounded-full bg-terracotta animate-ping" />
          <span>Loading Ashwini Enterprises Catalog &amp; Rates...</span>
        </div>
      </div>
    </div>
  );
}
