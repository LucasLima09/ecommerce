export type Categoria = {
    id: string;
    nome: string;
};

export type Produto = {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    categoria: Categoria["id"];
    estoque: number;
    imagem: string;
};

export type FiltrosProdutos = {
    categoria?: Categoria["id"];
    busca?: string;
};
