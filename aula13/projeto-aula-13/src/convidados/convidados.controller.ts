import { Controller, Get } from '@nestjs/common';

@Controller('convidados')
export class ConvidadosController {
  @Get()
  listar() {
    return { mensagem: 'Rota de convidados funcionando' };
  }
}