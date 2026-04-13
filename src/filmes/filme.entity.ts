import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Estilo } from '../estilos/estilo.entity';

@Entity('filmes')
export class Filme {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ type: 'int', nullable: true })
  estilo_id?: number;

  @Column({ type: 'char', length: 30, nullable: false })
  nome!: string;

  @Column({ type: 'char', length: 4, nullable: false })
  ano!: string;

  @Column({ type: 'char', length: 3, nullable: false })
  duracao!: string;

  @Column({ type: 'char', length: 45, nullable: false })
  foto!: string;

  @Column({ type: 'longtext', nullable: true })
  sinopse?: string;

  @Column({ type: 'char', length: 45, nullable: true })
  video?: string;

  @ManyToOne(() => Estilo, (estilo) => estilo.filmes, { nullable: true })
  @JoinColumn({ name: 'estilo_id' })
  estilo?: Estilo;
}
