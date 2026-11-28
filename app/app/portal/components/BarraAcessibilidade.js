'use client';

import { useAcessibilidade } from '../providers';

export function BarraAcessibilidade() {
  const {
    altoContraste,
    fonteAmpliada,
    alternarAltoContraste,
    alternarTamanhoFonte,
  } = useAcessibilidade();

  return (
    <nav aria-label="Barra de ferramentas de acessibilidade" className="barra-acessibilidade">
      <span className="barra-titulo">Acessibilidade IFMS:</span>

      <div className="barra-controles">
        <button
          type="button"
          onClick={alternarAltoContraste}
          aria-pressed={altoContraste}
          className="btn-acessibilidade"
        >
          Alto Contraste: <strong>{altoContraste ? 'Ativo' : 'Inativo'}</strong>
        </button>

        <button
          type="button"
          onClick={alternarTamanhoFonte}
          aria-pressed={fonteAmpliada}
          className="btn-acessibilidade"
        >
          Tamanho da Fonte: <strong>{fonteAmpliada ? 'Ampliada' : 'Normal'}</strong>
        </button>
      </div>
    </nav>
  );
}