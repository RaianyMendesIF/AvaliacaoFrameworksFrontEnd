import { SidebarCursos } from './_components/SidebarCursos';
import { Suspense } from 'react';

export default function CursosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <Suspense fallback={<div className="flex-1 p-6">Carregando...</div>}>
        <SidebarCursos />
      </Suspense>
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  );
}