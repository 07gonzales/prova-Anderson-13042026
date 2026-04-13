import { Repository } from 'typeorm';
import { Filme } from './filme.entity';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
export declare class FilmesService {
    private filmesRepository;
    constructor(filmesRepository: Repository<Filme>);
    create(createFilmeDto: CreateFilmeDto): Promise<Filme>;
    findAll(nome?: string): Promise<Filme[]>;
    findOne(id: number): Promise<Filme>;
    update(id: number, updateFilmeDto: UpdateFilmeDto): Promise<Filme>;
    remove(id: number): Promise<void>;
}
