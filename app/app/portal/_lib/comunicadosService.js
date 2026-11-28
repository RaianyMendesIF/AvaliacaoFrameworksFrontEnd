import 'server-only';

/**
 * Simula a consulta a um banco de dados interno ou API privada do IFMS
 * utilizando credenciais restritas ao ambiente de servidor.
 */
export async function buscarComunicadosInternos() {
  const apiKeyInterna = process.env.IFMS_INTERNAL_API_KEY || 'chave-secreta-servidor';

  // Exemplo de verificação que jamais deve ser exposta ao bundle do cliente
  if (!apiKeyInterna) {
    throw new Error('Credencial de acesso interno do IFMS não configurada.');
  }

  // Simulação de latência de banco de dados / API institucional
  await new Promise((resolve) => setTimeout(resolve, 150));

  return [
    {
      id: 'COM-2026-01',
      titulo: 'Manutenção Programada no SUAP e Rede Wi-Fi',
      setor: 'DIRTI - Diretoria de Tecnologia da Informação',
      data: '27/11/2026',
      nivel: 'Restrito a Servidores',
      conteudo:
        'Neste sábado, das 08h às 12h, o acesso ao SUAP passará por atualização de segurança. Salve seus processos no SEI antes do horário previsto.',
    },
    {
      id: 'COM-2026-02',
      titulo: 'Prazo Final para Lançamento de Notas do Semestre',
      setor: 'PROEN - Pró-Reitoria de Ensino',
      data: '25/11/2026',
      nivel: 'Uso Interno',
      conteudo:
        'Lembramos aos docentes que o fechamento dos diários eletrônicos dos campi encerra-se na próxima sexta-feira às 23h59.',
    },
    {
      id: 'COM-2026-03',
      titulo: 'Edital Interno de Capacitação e Afastamento',
      setor: 'PROGEP - Pró-Reitoria de Gestão de Pessoas',
      data: '20/11/2026',
      nivel: 'Confidencial - Interno',
      conteudo:
        'Estão abertas as inscrições para o plano anual de qualificação de servidores técnico-administrativos e docentes.',
    },
  ];
}