
import { z } from 'zod';

export const funcionariosSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),

  email: z.string().email('E-mail inválido'),

  idade: z.coerce
    .number()
    .min(18, 'Idade mínima 18')
    .max(65, 'Idade máxima 65'),

  departamento: z.string().refine(
    (valor) => ['TI', 'RH', 'Vendas'].includes(valor),
    'Departamento inválido',
  ),
});

export type Funcionario = z.infer<typeof funcionariosSchema>;
