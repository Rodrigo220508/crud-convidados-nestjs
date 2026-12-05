
import { z } from 'zod';

export const criarConvidadoSchema = z.object({
  nome: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
  idade: z.number().int().min(1, 'A idade deve ser maior que zero'),
  email: z.string().email('Informe um e-mail válido'),
  telefone: z.string().optional(),
});

export const atualizarConvidadoSchema = criarConvidadoSchema.partial();

export type CriarConvidadoDto = z.infer<typeof criarConvidadoSchema>;

export type AtualizarConvidadoDto = z.infer<typeof atualizarConvidadoSchema>;
