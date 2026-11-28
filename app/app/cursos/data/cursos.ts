export interface Curso {
  id: string;
  titulo: string;
  sigla: string;
  cargahoraria: number;
  ementa: string;
  prerequisitos: string[];
  
}

export const CURSOS_CADASTRADOS: Curso[] = [
  {
    id: '1',
    titulo: 'Sistemas Web',
    sigla: 'SW',
    cargahoraria: 80,
    ementa: 'Introdução aos sistemas web',
    prerequisitos: [],
  },
  {
    id: '2',
    titulo: 'Banco de Dados',
    sigla: 'BD',
    cargahoraria: 80,
    ementa: 'Introdução aos bancos de dados',
    prerequisitos: [],
  },
  {
    id: '3',
    titulo: 'Engenharia de Software',
    sigla: 'ES',
    cargahoraria: 120,
    ementa: 'Introdução à engenharia de software',
    prerequisitos: [],
  },
];

export function buscarCursoPorId(id: string): Curso | undefined {
  return CURSOS_CADASTRADOS.find((curso) => curso.id === id);
}