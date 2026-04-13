import { FilmesService } from './filmes.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
export declare class FilmesController {
    private readonly filmesService;
    constructor(filmesService: FilmesService);
    create(createFilmeDto: CreateFilmeDto): Promise<import("./filme.entity").Filme>;
    findAll(nome?: string): Promise<import("./filme.entity").Filme[]>;
    findOne(id: number): Promise<import("./filme.entity").Filme>;
    update(id: number, updateFilmeDto: UpdateFilmeDto): Promise<import("./filme.entity").Filme>;
    remove(id: number): Promise<void>;
}
