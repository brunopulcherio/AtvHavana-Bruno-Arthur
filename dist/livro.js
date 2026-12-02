import { ItemAcervo } from "./ItemAcervo.js";
export class livro extends ItemAcervo {
    prazoEmprestimoDias() {
        return 14;
    }
}
