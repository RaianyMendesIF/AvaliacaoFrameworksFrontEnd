import { Suspense } from 'react';
import { BarraAcessibilidade } from './components/BarraAcessibilidade';
import { buscarComunicadosInternos } from './_lib/comunicadosService';

async function MuralAvisos() {
  const comunicados = await buscarComunicadosInternos();

  return (
    <section aria-label="Mural de avisos" className="mural-avisos">
      {comunicados.map((item) => (
        <article key={item.id} className="card-comunicado">
          <div className="card-meta">
            <span className="badge-nivel">{item.nivel}</span>
            <time dateTime={item.data}>{item.data}</time>
          </div>
          <h2>{item.titulo}</h2>
          <p className="card-setor">{item.setor}</p>
          <p className="card-conteudo">{item.conteudo}</p>
        </article>
      ))}
    </section>
  );
}

export default function PortalComunicadosPage() {
  return (
    <div className="portal-wrapper">
      <BarraAcessibilidade />

      <main className="portal-main">
        <header className="portal-header">
          <h1>Portal de Comunicados do IFMS</h1>
          <p>Avisos oficiais e informações internas para a comunidade acadêmica.</p>
        </header>

        <Suspense fallback={<p>Carregando comunicados internos...</p>}>
          <MuralAvisos />
        </Suspense>
      </main>
    </div>
  );
}