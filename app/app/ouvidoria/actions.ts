"use server";

import { revalidatePath } from "next/cache";
import {
  adicionarManifestacao,
  type TipoManifestacao,
} from "./_lib/ouvidoria-db";

export interface OuvidoriaActionState {
  sucesso: boolean;
  erro?: {
    codigo: string;
    mensagem: string;
    campo?: "nome" | "tipo" | "mensagem";
  };
  feedback?: string;
}

const TIPOS_VALIDOS: TipoManifestacao[] = ["Elogio", "Sugestão", "Reclamação"];

export async function registrarManifestacao(
  _prevState: OuvidoriaActionState,
  formData: FormData
): Promise<OuvidoriaActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  const tipo = String(formData.get("tipo") ?? "") as TipoManifestacao;
  const mensagem = String(formData.get("mensagem") ?? "").trim();

  // Validação no servidor
  if (!nome) {
    return {
      sucesso: false,
      erro: {
        codigo: "NOME_OBRIGATORIO",
        campo: "nome",
        mensagem: "Informe seu nome para registrar a manifestação.",
      },
    };
  }

  if (!TIPOS_VALIDOS.includes(tipo)) {
    return {
      sucesso: false,
      erro: {
        codigo: "TIPO_INVALIDO",
        campo: "tipo",
        mensagem: "Selecione um tipo de manifestação válido.",
      },
    };
  }

  if (mensagem.length < 10) {
    return {
      sucesso: false,
      erro: {
        codigo: "MENSAGEM_CURTA",
        campo: "mensagem",
        mensagem: "A mensagem deve conter pelo menos 10 caracteres.",
      },
    };
  }

  // Persistência em memória
  adicionarManifestacao({ nome, tipo, mensagem });

  // Revalidação imediata: o Next.js retorna o novo RSC payload na mesma resposta HTTP
  revalidatePath("/ouvidoria");

  return {
    sucesso: true,
    feedback: "Manifestação registrada com sucesso no mural público!",
  };
}