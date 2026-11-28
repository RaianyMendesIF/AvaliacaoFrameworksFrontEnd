import { fetchQuickMetrics } from '../_lib/data';

export default async function MetricCards() {
  const { activeStudents, activeClasses, approvalRate } = await fetchQuickMetrics();

  const metrics = [
    { label: 'Alunos Ativos', value: activeStudents.toLocaleString('pt-BR') },
    { label: 'Turmas em Andamento', value: activeClasses },
    { label: 'Aprovação Geral', value: `${approvalRate}%` },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <p className="text-sm font-medium text-slate-500">{metric.label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{metric.value}</p>
        </div>
      ))}
    </section>
  );
}