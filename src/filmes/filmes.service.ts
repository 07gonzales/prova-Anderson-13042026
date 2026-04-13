import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Filme } from './filme.entity';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';

@Injectable()
export class FilmesService {
  constructor(
    @InjectRepository(Filme)
    private filmesRepository: Repository<Filme>,
  ) {}

  async create(createFilmeDto: CreateFilmeDto): Promise<Filme> {
    const filme = this.filmesRepository.create(createFilmeDto);
    return this.filmesRepository.save(filme);
  }

  async findAll(nome?: string): Promise<Filme[]> {
    if (nome) {
      return this.filmesRepository.find({
        where: { nome: Like(`%${nome}%`) },
        relations: ['estilo'],
      });
    }
    return this.filmesRepository.find({
      relations: ['estilo'],
    });
  }

  async findOne(id: number): Promise<Filme> {
    const filme = await this.filmesRepository.findOne({
      where: { id },
      relations: ['estilo'],
    });
    if (!filme) {
      throw new NotFoundException(`Filme com ID ${id} não encontrado`);
    }
    return filme;
  }

  async update(id: number, updateFilmeDto: UpdateFilmeDto): Promise<Filme> {
    await this.findOne(id); // Verifica se o filme existe
    await this.filmesRepository.update(id, updateFilmeDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const filme = await this.findOne(id); // Verifica se o filme existe
    await this.filmesRepository.remove(filme);
  }
}
