// app/(public)/loading.tsx
export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Hero skeleton */}
      <div className="h-screen bg-stone-200" />

      {/* Cards skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14 space-y-4">
          <div className="h-3 w-24 bg-stone-200 rounded-full mx-auto" />
          <div className="h-10 w-64 bg-stone-200 rounded-full mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-sm">
              <div className="h-64 bg-stone-200" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-stone-200 rounded-full w-3/4" />
                <div className="h-4 bg-stone-100 rounded-full w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
