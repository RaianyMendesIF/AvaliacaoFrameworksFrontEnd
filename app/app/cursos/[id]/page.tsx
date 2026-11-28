import { buscarCursoPorId} from '../data/cursos';
import NotFound from '../not-found';

export default async function Curso({ 
    params }: { params: Promise<{ id: string }> }) {

    const { id } = await params
    const curso = buscarCursoPorId(id);

    if(!curso) {
        return <NotFound />;
    }

    return(
        <div>
            <h1>{curso.titulo}</h1>
            <p>{curso.id}</p>
        </div>
    )
}