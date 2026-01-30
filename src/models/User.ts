// Define a estrutura de um Usuário (Model)
export class User {

    // Identificador único do usuário
    public id: number;

    // Nome do usuário
    public nome: string;

    // Email do usuário
    public email: string;

    // Construtor: executa quando criamos um novo User
    constructor(id: number, nome: string, email: string) {
        this.id = id;       // Atribui o id recebido
        this.nome = nome;   // Atribui o nome recebido
        this.email = email; // Atribui o email recebido
    }
}

// Array que simula um banco de dados em memória
export let usuarios: User[] = [];
