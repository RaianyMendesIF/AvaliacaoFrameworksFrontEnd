import {
  listarManifestacoes,
  type TipoManifestacao,
} from "./_lib/ouvidoria-db";
import { FormularioOuvidoria } from "./FormularioOuvidoria";

const badgePorTipo: Record<TipoManifestacao, string> = {
  Elogio: "bg-emerald-100 text-emerald-800",
  Sugestão: "bg-blue-100 text-blue-800",
  Reclamação: "bg-amber-100 text-amber-800",
};

export default function OuvidoriaPage() {
  const manifestacoes = listarManifestacoes();

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-zinc-900">
          Ouvidoria Acadêmica
        </h1>
        <p className="text-sm text-zinc-600">
          Envie elogios, sugestões ou reclamações. As manifestações válidas são
          publicadas imediatamente no mural abaixo.
        </p>
      </header>

      <FormularioOuvidoria />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900">
          Mural Público ({manifestacoes.length})
        </h2>

        {manifestacoes.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Nenhuma manifestação registrada até o momento.
          </p>
        ) : (
          <ul className="space-y-3">
            {manifestacoes.map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-medium text-zinc-900">{item.nome}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgePorTipo[item.tipo]}`}
                  >
                    {item.tipo}
                  </span>
                </div>
                <p className="text-sm text-zinc-700">{item.mensagem}</p>
                <time className="mt-2 block text-xs text-zinc-400">
                  {item.criadoEm}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}