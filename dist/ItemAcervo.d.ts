import { Emprestavel } from "./Emprestavel.js";
export declare abstract class ItemAcervo implements Emprestavel {
    codigo: string;
    titulo: string;
    protected disponivel: boolean;
    constructor(codigo: string, titulo: string);
    verificarDisponibilidade(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    abstract prazoEmprestimoDias(): number;
}
//# sourceMappingURL=ItemAcervo.d.ts.map