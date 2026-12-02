import { ItemAcervo } from "./ItemAcervo.js";

export class periodico extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 3;
    }
}