import { ItemAcervo } from "./ItemAcervo.js";

export class livro extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 14;
    }
}