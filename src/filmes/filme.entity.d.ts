import { Estilo } from '../estilos/estilo.entity';
export declare class Filme {
    id: number;
    estilo_id?: number;
    nome: string;
    ano: string;
    duracao: string;
    foto: string;
    sinopse?: string;
    video?: string;
    estilo?: Estilo;
}
