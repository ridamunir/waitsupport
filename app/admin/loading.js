// v4.6: instant navigation feedback. Next.js shows this skeleton
// while the server component still renders — before this, navigation
// looked frozen until the server responded (no loading UI at all).
// Same slate styling as the panel; no data is fetched here.
//
// Delayed appearance (Nomi's rule): the skeleton stays invisible
// for the first 300ms and only fades in if loading is STILL going
// on after that. On a fast load the content arrives before 300ms,
// so the skeleton never flashes at all — it is never forced, it
// only shows when there is a real delay.
export default function AdminLoading() {
  return (
    <>
      <style>{`@keyframes admin-loading-in { from { opacity: 0; } to { opacity: 1; } } .admin-loading-delayed { opacity: 0; animation: admin-loading-in 0.2s ease 0.3s forwards; }`}</style>
      <div className="admin-loading-delayed space-y-6" aria-busy="true" aria-label="Loading">
        <div className="h-8 w-48 animate-pulse rounded-md bg-slate-200" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-lg border bg-white p-5">
              <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-8 w-12 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
        <div className="rounded-lg border bg-white p-5">
          <div className="h-5 w-32 animate-pulse rounded bg-slate-200" />
          <p className="mt-4 text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    </>
  );
}
