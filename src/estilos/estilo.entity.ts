import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Filme } from '../filmes/filme.entity';

@Entity('estilos')
export class Estilo {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ type: 'char', length: 15, nullable: false })
  nome!: string;

  @OneToMany(() => Filme, (filme) => filme.estilo, { cascade: true })
  filmes!: Filme[];
}
