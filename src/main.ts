import {biblioteca} from "./biblioteca.js";
import {usuario} from "./usuario.js";
import {livro} from "./livro.js";
import {Dvd} from "./dvd.js";
const bib = new biblioteca();

bib.cadastrarUsuario(new usuario("U001", "ana"));
bib.cadastrarItem(new livro("L01", "Typescript Avançado"));
bib.cadastrarItem(new Dvd("D01", "Filme de programação"));

try {
    bib.emprestar("U001", "L01");
    console.log("emprestimo realizado com sucesso!");

    bib.devolver("L01");
    console.log("devolução realizada com sucesso!");
} catch (e: any) {
    console.log("erro:", e.message);
}