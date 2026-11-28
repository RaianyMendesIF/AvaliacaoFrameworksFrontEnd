export type TipoManifestacao = "Elogio" | "Sugestão" | "Reclamação";

export interface Manifestacao {
  id: string;
  nome: string;
  tipo: TipoManifestacao;
  mensagem: string;
  criadoEm: string;
}

const globalForDb = globalThis as unknown as {
  manifestacoes?: Manifestacao[];
};

const manifestacoes: Manifestacao[] = globalForDb.manifestacoes ?? [
  {
    id: "1",
    nome: "Ana Beatriz",
    tipo: "Elogio",
    mensagem: "O novo horário estendido da biblioteca ajudou muito nas provas finais.",
    criadoEm: new Date().toLocaleString("pt-BR"),
  },
];

if (process.env.NODE_ENV !== "production") {
  globalForDb.manifestacoes = manifestacoes;
}

export function listarManifestacoes(): Manifestacao[] {
  // Retorna do mais recente para o mais antigo
  return [...manifestacoes].reverse();
}

export function adicionarManifestacao(
  dados: Omit<Manifestacao, "id" | "criadoEm">
): Manifestacao {
  const nova: Manifestacao = {
    id: crypto.randomUUID(),
    ...dados,
    criadoEm: new Date().toLocaleString("pt-BR"),
  };

  manifestacoes.push(nova);
  return nova;
}