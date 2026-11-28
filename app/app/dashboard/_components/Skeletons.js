export function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="p-6 rounded-xl border border-slate-200 bg-white space-y-3"
        >
          <div className="h-4 w-28 bg-slate-200 rounded" />
          <div className="h-8 w-20 bg-slate-300 rounded" />
        </div>
      ))}
    </div>
  );
}

export function DropoutReportSkeleton() {
  return (
    <div className="p-6 rounded-xl border border-slate-200 bg-white animate-pulse space-y-4">
      <div className="h-5 w-64 bg-slate-300 rounded" />
      <div className="space-y-3 pt-2">
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="grid grid-cols-4 gap-4 py-2 border-b border-slate-100">
            <div className="h-4 bg-slate-200 rounded w-16" />
            <div className="h-4 bg-slate-200 rounded w-20" />
            <div className="h-4 bg-slate-200 rounded w-16" />
            <div className="h-4 bg-slate-200 rounded w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}