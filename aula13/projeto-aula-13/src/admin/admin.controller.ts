import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {
  @Get()
  inicio() {
    return { mensagem: 'Área do supervisor' };
  }

  @Get('relatorio')
  relatorio() {
    return { mensagem: 'Relatório do supervisor' };
  }
}