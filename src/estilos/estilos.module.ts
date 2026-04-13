import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstilosService } from './estilos.service';
import { EstilosController } from './estilos.controller';
import { Estilo } from './estilo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Estilo])],
  controllers: [EstilosController],
  providers: [EstilosService],
})
export class EstilosModule {}
