import {
  IsString,
  IsNotEmpty,
  Length,
  IsOptional,
  IsNumber,
} from 'class-validator';

export class CreateFilmeDto {
  @IsOptional()
  @IsNumber({}, { message: 'O estilo_id deve ser um número' })
  estilo_id?: number;

  @IsNotEmpty({ message: 'O nome do filme é obrigatório' })
  @IsString({ message: 'O nome deve ser uma string' })
  @Length(1, 30, {
    message: 'O nome do filme deve ter entre 1 e 30 caracteres',
  })
  nome!: string;

  @IsNotEmpty({ message: 'O ano é obrigatório' })
  @IsString({ message: 'O ano deve ser uma string' })
  @Length(4, 4, { message: 'O ano deve ter 4 caracteres' })
  ano!: string;

  @IsNotEmpty({ message: 'A duração é obrigatória' })
  @IsString({ message: 'A duração deve ser uma string' })
  @Length(1, 3, {
    message: 'A duração deve ter entre 1 e 3 caracteres',
  })
  duracao!: string;

  @IsNotEmpty({ message: 'A foto é obrigatória' })
  @IsString({ message: 'A foto deve ser uma string' })
  @Length(1, 45, {
    message: 'O caminho da foto deve ter entre 1 e 45 caracteres',
  })
  foto!: string;

  @IsOptional()
  @IsString({ message: 'A sinopse deve ser uma string' })
  sinopse?: string;

  @IsOptional()
  @IsString({ message: 'O video deve ser uma string' })
  @Length(0, 45, {
    message: 'O caminho do video deve ter no máximo 45 caracteres',
  })
  video?: string;
}
