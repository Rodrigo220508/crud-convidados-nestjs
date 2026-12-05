
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
import { PartialType } from '@nestjs/swagger';

export class ConvidadoDoc {
  @ApiProperty({
    example: 'Rodrigo Gonçalves',
    description: 'Nome completo do convidado',
  })
  
  nome: string;
  

  @ApiProperty({
    example: 18,
    description: 'Idade do convidado',
  })
  idade: number;

  @ApiProperty({
    example: 'rodrigo@email.com',
    description: 'E-mail do convidado',
  })
  email: string;

  @ApiPropertyOptional({
    example: '(51) 99999-9999',
    description: 'Telefone do convidado',
  })
  telefone?: string;
}

export class AtualizarConvidadoDoc extends PartialType(ConvidadoDoc) {}
