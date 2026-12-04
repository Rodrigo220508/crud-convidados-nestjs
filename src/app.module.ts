import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { FuncionariosController } from './funcionarios/funcionarios.controller.js';

@Module({
  imports: [],
  controllers: [AppController, FuncionariosController],
  providers: [AppService],
})
export class AppModule {}
