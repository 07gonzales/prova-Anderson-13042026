import { EstilosService } from './estilos.service';
import { CreateEstiloDto } from './dto/create-estilo.dto';
import { UpdateEstiloDto } from './dto/update-estilo.dto';
export declare class EstilosController {
    private readonly estilosService;
    constructor(estilosService: EstilosService);
    create(createEstiloDto: CreateEstiloDto): Promise<import("./estilo.entity").Estilo>;
    findAll(nome?: string): Promise<import("./estilo.entity").Estilo[]>;
    findOne(id: number): Promise<import("./estilo.entity").Estilo>;
    update(id: number, updateEstiloDto: UpdateEstiloDto): Promise<import("./estilo.entity").Estilo>;
    remove(id: number): Promise<void>;
}
