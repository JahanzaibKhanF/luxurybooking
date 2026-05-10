// app/(public)/apartments/[id]/loading.tsx
export default function ApartmentLoading() {
  return (
    <div className="animate-pulse max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="h-4 w-32 bg-stone-200 rounded-full mb-6" />

      {/* Gallery */}
      <div className="gallery-grid rounded-2xl overflow-hidden mb-12">
        <div className="main-image bg-stone-200" />
        <div className="bg-stone-100" />
        <div className="bg-stone-150" />
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-5">
          <div className="flex gap-3">
            <div className="h-7 w-24 bg-stone-200 rounded-full" />
            <div className="h-7 w-28 bg-stone-100 rounded-full" />
          </div>
          <div className="h-12 w-3/4 bg-stone-200 rounded-xl" />
          <div className="space-y-3">
            <div className="h-4 bg-stone-100 rounded-full" />
            <div className="h-4 bg-stone-100 rounded-full" />
            <div className="h-4 bg-stone-100 rounded-full w-4/5" />
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="h-80 bg-stone-200 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
