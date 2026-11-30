export type Usuario = {
    id: number;
    nome: string;
    email: string;
};

export type Sessao = {
    token: string;
    usuario: Usuario;
};

export type NovoUsuario = {
    nome: string;
    email: string;
    senha: string;
};
