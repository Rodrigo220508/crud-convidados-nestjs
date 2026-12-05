
import { Injectable, NotFoundException } from '@nestjs/common';

import type {
  CriarConvidadoDto,
  AtualizarConvidadoDto,
} from './convidado.schema.js';

export interface Convidado {
  id: number;
  nome: string;
  idade: number;
  email: string;
  telefone?: string;
}

@Injectable()
export class ConvidadosService {
  private convidados: Convidado[] = [];
  private proximoId = 1;

  listarTodos(nome?: string): Convidado[] {
    if (nome) {
      return this.convidados.filter((c) =>
        c.nome.toLowerCase().includes(nome.toLowerCase()),
      );
    }

    return this.convidados;
  }

  buscarPorId(id: number): Convidado {
    const convidado = this.convidados.find((c) => c.id === id);

    if (!convidado) {
      throw new NotFoundException('Convidado não encontrado');
    }

    return convidado;
  }

  criar(dados: CriarConvidadoDto): Convidado {
    const novoConvidado: Convidado = {
      id: this.proximoId++,
      ...dados,
    };

    this.convidados.push(novoConvidado);

    return novoConvidado;
  }

  atualizar(id: number, dados: CriarConvidadoDto): Convidado {
    const convidado = this.buscarPorId(id);

    Object.assign(convidado, dados);

    return convidado;
  }

  atualizarParcialmente(
    id: number,
    dados: AtualizarConvidadoDto,
  ): Convidado {
    const convidado = this.buscarPorId(id);

    Object.assign(convidado, dados);

    return convidado;
  }

  remover(id: number): void {
    this.buscarPorId(id);

    this.convidados = this.convidados.filter((c) => c.id !== id);
  }
}
