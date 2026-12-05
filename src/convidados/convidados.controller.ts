
import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

import { ConvidadosService } from './convidados.service.js';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';

import {
  criarConvidadoSchema,
  atualizarConvidadoSchema,
  type CriarConvidadoDto,
  type AtualizarConvidadoDto,
} from './convidado.schema.js';

import {
  ConvidadoDoc,
  AtualizarConvidadoDoc,
} from './convidado.doc.js';

@ApiTags('convidados')
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly convidadosService: ConvidadosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os convidados ou filtrar por nome' })
  @ApiResponse({ status: 200, description: 'Lista de convidados' })
  listarTodos(@Query('nome') nome?: string) {
    return this.convidadosService.listarTodos(nome);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar convidado por ID' })
  @ApiResponse({ status: 200, description: 'Convidado encontrado' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.convidadosService.buscarPorId(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastrar um convidado' })
  @ApiBody({ type: ConvidadoDoc })
  @ApiResponse({ status: 201, description: 'Convidado cadastrado' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  criar(
    @Body(new ZodValidationPipe(criarConvidadoSchema))
    dados: CriarConvidadoDto,
  ) {
    return this.convidadosService.criar(dados);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar todos os dados do convidado' })
  @ApiBody({ type: ConvidadoDoc })
  @ApiResponse({ status: 200, description: 'Convidado atualizado' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(criarConvidadoSchema))
    dados: CriarConvidadoDto,
  ) {
    return this.convidadosService.atualizar(id, dados);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar parcialmente um convidado' })
  @ApiBody({ type: AtualizarConvidadoDoc })
  @ApiResponse({ status: 200, description: 'Convidado atualizado parcialmente' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  atualizarParcialmente(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(atualizarConvidadoSchema))
    dados: AtualizarConvidadoDto,
  ) {
    return this.convidadosService.atualizarParcialmente(id, dados);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir um convidado' })
  @ApiResponse({ status: 204, description: 'Convidado excluído' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.convidadosService.remover(id);
  }
}
     