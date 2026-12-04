
import { Controller, Post, Body } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { funcionariosSchema } from './funcionarios.schema.js';
import type { Funcionario } from './funcionarios.schema.js';

@Controller('funcionarios')
export class FuncionariosController {
  @Post()
  criar(
    @Body(new ZodValidationPipe(funcionariosSchema))
    funcionario: Funcionario,
  ) {
    return {
      mensagem: 'Funcionário cadastrado com sucesso!',
      dados: funcionario,
    };
  }
}
