export class usuario {
    constructor(
        public matricula: string,
        public nome: string,
        public bloqueado: boolean = false
    ) {}
}