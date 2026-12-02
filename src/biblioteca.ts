import {usuario} from "./usuario.js";
import {ItemAcervo} from "./ItemAcervo.js";
import {Emprestimo} from "./emprestimo.js";
import {BibliotecaException} from "./excecoes.js";

export class biblioteca {
    private usuarios: usuario[] = []; 
    private itens: ItemAcervo[] = []; 
    private emprestimos: Emprestimo[] = []; 

    cadastrarUsuario(u: usuario): void{
        this.usuarios.push(u);
    }
    cadastrarItem(i: ItemAcervo): void{
        this.itens.push(i);
    }
    emprestar(matricula: string, codigoItem: string): void {
        const u = this.usuarios.find(user => user.matricula === matricula);
        if (!u) throw new BibliotecaException(`Utilizador ${matricula} nao encontrado.`);
        if (u.bloqueado) throw new BibliotecaException(`Utilizador ${matricula} está bloqueado.`);
        
        const item = this.itens.find(i => i.codigo === codigoItem);
        if (!item) throw new BibliotecaException(`item ${codigoItem} nao encontrado.`);
        if (!item.verificarDisponibilidade()) throw new BibliotecaException(`item ${codigoItem} indisponivel.`);

        this.emprestimos.push(new Emprestimo(u,item));
    }
    devolver(codigoItem:string): void {
        const emp = this.emprestimos.find(e => e.item.codigo === codigoItem && e.item.verificarDisponibilidade() === false);
        if (!emp) throw new BibliotecaException(`emprestimo ativo para o item ${codigoItem} nao encontrado.`);
        emp.item.marcarComoDevolvido();

    }
}
 