import { Emprestavel } from "./Emprestavel.js";

export abstract class ItemAcervo implements Emprestavel {
    protected disponivel: boolean = true;

    constructor(public codigo: string, public titulo: string) {}

    verificarDisponibilidade(): boolean {
        return this.disponivel;    
    }

    marcarComoEmprestado(): void {
    this.disponivel=false; 
    }

    marcarComoDevolvido(): void {
        this.disponivel = true;
    }

    abstract prazoEmprestimoDias(): number;



}