import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Estilo } from './estilo.entity';
import { CreateEstiloDto } from './dto/create-estilo.dto';
import { UpdateEstiloDto } from './dto/update-estilo.dto';

@Injectable()
export class EstilosService {
  constructor(
    @InjectRepository(Estilo)
    private estilosRepository: Repository<Estilo>,
  ) {}

  async create(createEstiloDto: CreateEstiloDto): Promise<Estilo> {
    const estilo = this.estilosRepository.create(createEstiloDto);
    return this.estilosRepository.save(estilo);
  }

  async findAll(nome?: string): Promise<Estilo[]> {
    if (nome) {
      return this.estilosRepository.find({
        where: { nome: Like(`%${nome}%`) },
        relations: ['filmes'],
      });
    }
    return this.estilosRepository.find({
      relations: ['filmes'],
    });
  }

  async findOne(id: number): Promise<Estilo> {
    const estilo = await this.estilosRepository.findOne({
      where: { id },
      relations: ['filmes'],
    });
    if (!estilo) {
      throw new NotFoundException(`Estilo com ID ${id} não encontrado`);
    }
    return estilo;
  }

  async update(id: number, updateEstiloDto: UpdateEstiloDto): Promise<Estilo> {
    await this.findOne(id); // Verifica se o estilo existe
    await this.estilosRepository.update(id, updateEstiloDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const estilo = await this.findOne(id); // Verifica se o estilo existe
    await this.estilosRepository.remove(estilo);
  }
}
