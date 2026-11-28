'use client';
import { CURSOS_CADASTRADOS } from '../data/cursos';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


export function SidebarCursos() {
  const [expandido, setExpandido] = useState(true);
  const pathname = usePathname();

  return (
    <aside
      className={`flex flex-col border-r border-zinc-200 bg-zinc-50 transition-all duration-300 ${
        expandido ? 'w-64' : 'w-20'
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-4">
        {expandido && (
          <span className="font-semibold text-zinc-800 truncate">
            Meus Cursos
          </span>
        )}

        <button
          type="button"
          onClick={() => setExpandido((prev) => !prev)}
          aria-expanded={expandido}
          aria-label={expandido ? 'Recolher menu' : 'Expandir menu'}
          className="rounded-md p-2 text-zinc-600 hover:bg-zinc-200 transition-colors"
        >
          {expandido ? '◀' : '▶'}
        </button>
      </div>


      <nav className="flex-1 p-3">
        <ul className="space-y-2">
          {CURSOS_CADASTRADOS.map((curso) => {
            const href = `/cursos/${curso.id}`;
            const ativo = pathname === href;

            return (
              <li key={curso.id}>
                <Link
                  href={href}
                  title={!expandido ? curso.titulo : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    ativo
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-700 hover:bg-zinc-200'
                  } ${!expandido ? 'justify-center' : ''}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-black/10 text-xs font-bold">
                    {curso.sigla}
                  </span>

                  {expandido && (
                    <span className="truncate">{curso.titulo}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}