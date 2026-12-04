import type { Funcionario } from './funcionarios.schema.js';
export declare class FuncionariosController {
    criar(funcionario: Funcionario): {
        mensagem: string;
        dados: {
            nome: string;
            email: string;
            idade: number;
            departamento: string;
        };
    };
}
