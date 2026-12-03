
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';

@Controller('produtos')
export class ProdutosController {
  private produtos = [
    { id: 1, nome: 'Notebook', preco: 3500 },
    { id: 2, nome: 'Mouse', preco: 80 },
    { id: 3, nome: 'Teclado', preco: 150 },
  ];

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    const produto = this.produtos.find((item) => item.id === id);

    if (!produto) {
      throw new NotFoundException('Produto não encontrado');
    }

    return produto;
  }
}
