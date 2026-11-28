import { fetchDropoutHistory } from '../_lib/data';

export default async function DropoutReport() {
  const history = await fetchDropoutHistory();

  return (
    <section className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Relatório Histórico de Evasão
        </h2>
        <p className="text-sm text-slate-500">
          Consolidado dos últimos 5 semestres letivos
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3">Semestre</th>
              <th className="py-3">Matriculados</th>
              <th className="py-3">Evadidos</th>
              <th className="py-3">Taxa de Evasão</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {history.map((row) => (
              <tr key={row.semester} className="hover:bg-slate-50">
                <td className="py-3 font-medium text-slate-900">{row.semester}</td>
                <td className="py-3">{row.enrolled.toLocaleString('pt-BR')}</td>
                <td className="py-3">{row.dropouts}</td>
                <td className="py-3 font-semibold text-amber-700">{row.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}