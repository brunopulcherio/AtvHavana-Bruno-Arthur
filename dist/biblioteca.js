import { Emprestimo } from "./emprestimo.js";
import { BibliotecaException } from "./excecoes.js";
export class biblioteca {
    usuarios = [];
    itens = [];
    emprestimos = [];
    cadastrarUsuario(u) {
        this.usuarios.push(u);
    }
    cadastrarItem(i) {
        this.itens.push(i);
    }
    emprestar(matricula, codigoItem) {
        const u = this.usuarios.find(user => user.matricula === matricula);
        if (!u)
            throw new BibliotecaException(`Utilizador ${matricula} nao encontrado.`);
        if (u.bloqueado)
            throw new BibliotecaException(`Utilizador ${matricula} está bloqueado.`);
        const item = this.itens.find(i => i.codigo === codigoItem);
        if (!item)
            throw new BibliotecaException(`item ${codigoItem} nao encontrado.`);
        if (!item.verificarDisponibilidade())
            throw new BibliotecaException(`item ${codigoItem} indisponivel.`);
        this.emprestimos.push(new Emprestimo(u, item));
    }
    devolver(codigoItem) {
        const emp = this.emprestimos.find(e => e.item.codigo === codigoItem && e.item.verificarDisponibilidade() === false);
        if (!emp)
            throw new BibliotecaException(`emprestimo ativo para o item ${codigoItem} nao encontrado.`);
        emp.item.marcarComoDevolvido();
    }
}
