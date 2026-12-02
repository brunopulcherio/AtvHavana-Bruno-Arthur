import { ItemAcervo } from "./ItemAcervo.js";

export class equipamento extends ItemAcervo{
    prazoEmprestimoDias(): number {
        return 1;
    }
}