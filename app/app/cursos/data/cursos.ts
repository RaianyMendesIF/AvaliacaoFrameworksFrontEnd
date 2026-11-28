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
    ementa: 'Introdução aos sistemas web; HTML; CSS; JavaScript; Frameworks front-end',
    prerequisitos: ['3'],
  },
  {
    id: '2',
    titulo: 'Banco de Dados',
    sigla: 'BD',
    cargahoraria: 80,
    ementa: 'Introdução aos bancos de dados; Modelagem de dados; SQL; NoSQL; Administração de bancos de dados',
    prerequisitos: ['3'],
  },
  {
    id: '3',
    titulo: 'Engenharia de Software',
    sigla: 'ES',
    cargahoraria: 120,
    ementa: 'Introdução à engenharia de software; Métodos de desenvolvimento; Testes de software; Gestão de projetos',
    prerequisitos: [''],
  },
];

export function buscarCursoPorId(id: string): Curso | undefined {
  return CURSOS_CADASTRADOS.find((curso) => curso.id === id);
}