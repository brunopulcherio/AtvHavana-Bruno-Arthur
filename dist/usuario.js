export class usuario {
    matricula;
    nome;
    bloqueado;
    constructor(matricula, nome, bloqueado = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
}
