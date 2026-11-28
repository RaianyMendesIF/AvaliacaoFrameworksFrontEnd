import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { buscarCursoPorId} from '../data/cursos';
import Link from 'next/link';

 async function Curso({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params
    const curso = buscarCursoPorId(id);

    if(!curso) {
        notFound();
    }

    const cursosPreRequisitos = curso.prerequisitos
    .map((preId) => buscarCursoPorId(preId)).filter((item): item is NonNullable<typeof item> => Boolean(item));


    return(
        <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      
      <header className="border-b border-zinc-200 bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-7 text-white">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-white/20 px-2.5 py-1 text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            {curso.sigla}
          </span>
          <span className="rounded-md bg-black/20 px-2.5 py-1 text-xs font-medium">
            ID #{curso.id}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight">{curso.titulo}</h1>
      </header>

      
      <div className="space-y-8 p-8">
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Carga Horária
            </span>
            <p className="mt-1 text-2xl font-bold text-zinc-900">
              {curso.cargahoraria}h
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Pré-requisitos
            </span>
            <p className="mt-1 text-2xl font-bold text-zinc-900">
              {cursosPreRequisitos.length > 0
                ? `${cursosPreRequisitos.length} disciplina(s)`
                : 'Nenhum'}
            </p>
          </div>
        </div>

        
        <section>
          <h2 className="mb-2 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
            Ementa
          </h2>
          <p className="leading-relaxed text-zinc-700">{curso.ementa}</p>
        </section>

        
        <section>
          <h2 className="mb-3 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
            Disciplinas Pré-requisito
          </h2>

          {cursosPreRequisitos.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cursosPreRequisitos.map((pre) => (
                <li key={pre.id}>
                  <Link
                    href={`/cursos/${pre.id}`}
                    className="group flex items-center justify-between rounded-xl border border-zinc-200 p-3.5 transition-all hover:border-blue-400 hover:bg-blue-50/50"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                        {pre.sigla}
                      </span>
                      <span className="truncate font-medium text-zinc-800 group-hover:text-blue-700">
                        {pre.titulo}
                      </span>
                    </div>
                    <span className="text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-500">
              Este curso não exige pré-requisitos.
            </p>
          )}
        </section>
      </div>
    </article>
  );
}

export default async function CursoPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-6 text-zinc-500">Carregando curso...</p>}>
      <Curso params={params} />
    </Suspense>
  );}