import { SidebarCursos } from './_components/SidebarCursos';

export default function CursosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <SidebarCursos />
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  );
}