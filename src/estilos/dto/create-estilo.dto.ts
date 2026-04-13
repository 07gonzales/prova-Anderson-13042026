import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CreateEstiloDto {
  @IsNotEmpty({ message: 'O nome do estilo é obrigatório' })
  @IsString({ message: 'O nome deve ser uma string' })
  @Length(1, 15, {
    message: 'O nome do estilo deve ter entre 1 e 15 caracteres',
  })
  nome!: string;
}
