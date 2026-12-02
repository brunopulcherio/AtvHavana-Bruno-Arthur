import { ItemAcervo } from "./ItemAcervo.js";

export class Dvd extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 7;
    }
}

