// app/dashboard/loading.js
import { MetricsSkeleton, DropoutReportSkeleton } from './_components/Skeletons';

export default function DashboardLoading() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="space-y-2 animate-pulse">
        <div className="h-7 w-72 bg-slate-300 rounded" />
        <div className="h-4 w-56 bg-slate-200 rounded" />
      </div>

      <MetricsSkeleton />
      <DropoutReportSkeleton />
    </main>
  );
}