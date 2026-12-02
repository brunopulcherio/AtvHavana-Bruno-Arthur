export class Emprestimo {
    usuario;
    item;
    dataEmprestimo;
    constructor(usuario, item, dataEmprestimo = new Date()) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = dataEmprestimo;
        item.marcarComoEmprestado();
    }
}
