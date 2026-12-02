import {usuario} from "./usuario.js"
import { ItemAcervo } from "./ItemAcervo.js";

export class Emprestimo {
    constructor(
        public usuario: usuario, 
        public item: ItemAcervo,
        public dataEmprestimo: Date = new Date()
    ){
        item.marcarComoEmprestado();
    }
}
