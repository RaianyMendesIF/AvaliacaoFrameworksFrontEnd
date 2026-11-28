import { Suspense } from 'react';
import MetricCards from './_components/MetricCards';
import DropoutReport from './_components/DropoutReport';
import { MetricsSkeleton, DropoutReportSkeleton } from './_components/Skeletons';

export const dynamica = 'force-dynamic';

export default function DashboardPage() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Analítico Acadêmico
        </h1>
        <p className="text-sm text-slate-500">
          Acompanhamento institucional em tempo real
        </p>
      </header>

      {/* Bloco A: resolve em ~500ms sem esperar o Bloco B */}
      <Suspense fallback={<MetricsSkeleton />}>
        <MetricCards />
      </Suspense>

      {/* Bloco B: resolve em ~3000ms de forma independente */}
      <Suspense fallback={<DropoutReportSkeleton />}>
        <DropoutReport />
      </Suspense>
    </main>
  );
}