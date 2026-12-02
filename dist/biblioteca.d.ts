import { ItemAcervo } from "./ItemAcervo.js";
export declare class biblioteca {
    private usuarios;
    private itens;
    private emprestimos;
    cadastrarUsuario(u: Usuario): void;
    cadastrarItem(i: ItemAcervo): void;
    emprestar(matricula: string, codigoItem: string): void;
    devolver(codigoItem: string): void;
}
//# sourceMappingURL=biblioteca.d.ts.map