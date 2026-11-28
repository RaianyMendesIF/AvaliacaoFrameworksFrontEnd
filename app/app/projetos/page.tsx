'use client'

import { useState, useEffect, useMemo, FormEvent } from 'react';



interface AreaTematica {
  id: string;
  nome: string;
}

interface Projeto {
  id: string;
  nomeProjeto: string;
  areaTematica: string;
  prazoConclusao: string;
}

const AREA_TEMATICA = [
    {id: '1', nome: 'Frontend'},
    {id: '2', nome: 'Backend'},
    {id: '3', nome: 'Mobile'},
    {id: '4', nome: 'DevOps'},]


const STORAGE_KEY = '@app:projetos';

export default function CadastroProjetos() {

  const [nomeProjeto, setNomeProjeto] = useState('');
  const [areaTematica, setAreaTematica] = useState(AREA_TEMATICA[0].id);
  const [prazoConclusao, setPrazoConclusao] = useState('');
  const [nomeTocado, setNomeTocado] = useState(false);

  
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [carregado, setCarregado] = useState(false);

  
  const [busca, setBusca] = useState('');
  const [filtroArea, setFiltroArea] = useState('');

  
  const nomeInvalido = nomeTocado && nomeProjeto.trim().length < 5;

  
  useEffect(() => {
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);
    if (dadosSalvos) {
      setProjetos(JSON.parse(dadosSalvos));
    }
    setCarregado(true);
  }, []);

  
  useEffect(() => {
    if (carregado) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projetos));
    }
  }, [projetos, carregado]);

  
  const projetosFiltrados = useMemo(() => {
    return projetos.filter((projeto) => {
      const correspondeTexto = projeto.nomeProjeto
        .toLowerCase()
        .includes(busca.toLowerCase());
      const correspondeArea =
        filtroArea === '' || projeto.areaTematica === filtroArea;

      return correspondeTexto && correspondeArea;
    });
  }, [projetos, busca, filtroArea]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setNomeTocado(true);

    if (nomeProjeto.trim().length < 5) return;

    const novoProjeto: Projeto = {
      id: crypto.randomUUID(),
      nomeProjeto: nomeProjeto.trim(),
      areaTematica,
      prazoConclusao,
    };

    setProjetos((prev) => [novoProjeto, ...prev]);

    
    setNomeProjeto('');
    setPrazoConclusao('');
    setNomeTocado(false);
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4"
        noValidate
      >
        <h2 className="text-xl font-semibold text-gray-800">Novo Projeto</h2>

        <div>
          <label
            htmlFor="nomeProjeto"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nome do Projeto
          </label>
          <input
            type="text"
            name="nomeProjeto"
            id="nomeProjeto"
            minLength={5}
            required
            value={nomeProjeto}
            onChange={(e) => setNomeProjeto(e.target.value)}
            onBlur={() => setNomeTocado(true)}
            aria-invalid={nomeInvalido}
            className={`w-full px-3 py-2 rounded-lg border outline-none transition-colors ${
              nomeInvalido
                ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
            }`}
            placeholder="Ex: Plataforma de Ensino"
          />
          {nomeInvalido && (
            <p className="mt-1 text-sm text-red-600">
              O nome do projeto deve ter pelo menos 5 caracteres.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="areaTematica"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Área Temática
            </label>
            <select
              name="areaTematica"
              id="areaTematica"
              required
              aria-describedby="areaTematicaHelp"
              value={areaTematica}
              onChange={(e) => setAreaTematica(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            >
              {AREA_TEMATICA.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="prazoConclusao"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Prazo de Conclusão
            </label>
            <input
              type="date"
              name="prazoConclusao"
              id="prazoConclusao"
              required
              value={prazoConclusao}
              onChange={(e) => setPrazoConclusao(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full md:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors cursor-pointer"
        >
          Cadastrar Projeto
        </button>
      </form>

      <section className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar projeto por nome..."
            className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          />

          <select
            value={filtroArea}
            onChange={(e) => setFiltroArea(e.target.value)}
            className="md:w-64 px-3 py-2 rounded-lg border border-gray-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          >
            <option value="">Todas as áreas</option>
            {AREA_TEMATICA.map((area) => (
              <option key={area.id} value={area.id}>
                {area.nome}
              </option>
            ))}
          </select>
        </div>

        {projetosFiltrados.length === 0 ? (
          <p className="text-center text-gray-500 py-8 border border-dashed border-gray-300 rounded-xl">
            Nenhum projeto encontrado.
          </p>
        ) : (
          <ul className="space-y-3">
            {projetosFiltrados.map((projeto) => {
              const areaNome = AREA_TEMATICA.find(
                (a) => a.id === projeto.areaTematica
              )?.nome;

              return (
                <li
                  key={projeto.id}
                  className="p-4 bg-white rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {projeto.nomeProjeto}
                    </h3>
                    <span className="inline-block mt-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      {areaNome}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    Prazo: {projeto.prazoConclusao || 'Não definido'}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}