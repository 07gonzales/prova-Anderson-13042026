import { Repository } from 'typeorm';
import { Estilo } from './estilo.entity';
import { CreateEstiloDto } from './dto/create-estilo.dto';
import { UpdateEstiloDto } from './dto/update-estilo.dto';
export declare class EstilosService {
    private estilosRepository;
    constructor(estilosRepository: Repository<Estilo>);
    create(createEstiloDto: CreateEstiloDto): Promise<Estilo>;
    findAll(nome?: string): Promise<Estilo[]>;
    findOne(id: number): Promise<Estilo>;
    update(id: number, updateEstiloDto: UpdateEstiloDto): Promise<Estilo>;
    remove(id: number): Promise<void>;
}
