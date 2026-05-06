// app/admin/loading.tsx
export default function AdminLoading() {
  return (
    <div className="p-8 animate-pulse">
      <div className="h-8 w-48 bg-stone-200 rounded-xl mb-2" />
      <div className="h-4 w-64 bg-stone-100 rounded-full mb-10" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-stone-100 h-28" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-stone-200 rounded-2xl h-24" />
        <div className="bg-white border border-stone-100 rounded-2xl h-24" />
      </div>
    </div>
  );
}
