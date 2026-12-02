export class ItemAcervo {
    codigo;
    titulo;
    disponivel = true;
    constructor(codigo, titulo) {
        this.codigo = codigo;
        this.titulo = titulo;
    }
    verificarDisponibilidade() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        this.disponivel = false;
    }
    marcarComoDevolvido() {
        this.disponivel = true;
    }
}
