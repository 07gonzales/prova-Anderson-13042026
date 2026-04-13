import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstilosModule } from './estilos/estilos.module';
import { FilmesModule } from './filmes/filmes.module';
import { Estilo } from './estilos/estilo.entity';
import { Filme } from './filmes/filme.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'filmes_db',
      entities: [Estilo, Filme],
      synchronize: true,
      logging: process.env.NODE_ENV === 'development',
    }),
    EstilosModule,
    FilmesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
