"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  registrarManifestacao,
  type OuvidoriaActionState,
} from "./actions";

const estadoInicial: OuvidoriaActionState = {
  sucesso: false,
};

export function FormularioOuvidoria() {
  const [state, formAction, isPending] = useActionState(
    registrarManifestacao,
    estadoInicial
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.sucesso) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="space-y-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-zinc-900">
        Enviar Manifestação
      </h2>

      <div>
        <label
          htmlFor="nome"
          className="mb-1 block text-sm font-medium text-zinc-700"
        >
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          disabled={isPending}
          placeholder="Seu nome completo"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none disabled:bg-zinc-100"
        />
      </div>

      <div>
        <label
          htmlFor="tipo"
          className="mb-1 block text-sm font-medium text-zinc-700"
        >
          Tipo de Manifestação
        </label>
        <select
          id="tipo"
          name="tipo"
          defaultValue="Sugestão"
          disabled={isPending}
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none disabled:bg-zinc-100"
        >
          <option value="Elogio">Elogio</option>
          <option value="Sugestão">Sugestão</option>
          <option value="Reclamação">Reclamação</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="mensagem"
          className="mb-1 block text-sm font-medium text-zinc-700"
        >
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          disabled={isPending}
          placeholder="Descreva sua manifestação (mínimo de 10 caracteres)..."
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none disabled:bg-zinc-100"
        />
      </div>

      {state.erro && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {state.erro.mensagem}
        </div>
      )}

      {state.sucesso && state.feedback && (
        <div
          role="status"
          className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
        >
          {state.feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
      >
        {isPending ? "Registrando manifestação..." : "Enviar manifestação"}
      </button>
    </form>
  );
}