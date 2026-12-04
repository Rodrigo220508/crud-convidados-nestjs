import { z } from 'zod';
export declare const funcionariosSchema: z.ZodObject<{
    nome: z.ZodString;
    email: z.ZodString;
    idade: z.ZodCoercedNumber<unknown>;
    departamento: z.ZodString;
}, z.core.$strip>;
export type Funcionario = z.infer<typeof funcionariosSchema>;
