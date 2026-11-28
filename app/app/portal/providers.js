'use client';

import { createContext, useContext, useState } from 'react';

export const AcessibilidadeContext = createContext(null);

export function Providers({ children }) {
  const [altoContraste, setAltoContraste] = useState(false);
  const [fonteAmpliada, setFonteAmpliada] = useState(false);

  const alternarAltoContraste = () => setAltoContraste((prev) => !prev);
  const alternarTamanhoFonte = () => setFonteAmpliada((prev) => !prev);

  const classesTema = [
    'app-container',
    altoContraste ? 'alto-contraste' : '',
    fonteAmpliada ? 'fonte-ampliada' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <AcessibilidadeContext.Provider
      value={{
        altoContraste,
        fonteAmpliada,
        alternarAltoContraste,
        alternarTamanhoFonte,
      }}
    >
      <div className={classesTema}>{children}</div>
    </AcessibilidadeContext.Provider>
  );
}

export function useAcessibilidade() {
  const contexto = useContext(AcessibilidadeContext);
  if (!contexto) {
    throw new Error('useAcessibilidade deve ser usado dentro de <Providers>.');
  }
  return contexto;
}