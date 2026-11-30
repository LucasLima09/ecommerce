import { Produto } from "./produto";
import { Usuario } from "./usuario";

export type ItemCarrinho = {
    produtoId: Produto["id"];
    nome: string;
    preco: number;
    imagem: string;
    quantidade: number;
    subtotal: number;
};

export type Carrinho = {
    usuarioId: Usuario["id"];
    itens: ItemCarrinho[];
    quantidadeTotal: number;
    total: number;
};

export type AdicionarItemCarrinho = {
    produtoId: Produto["id"];
    quantidade: number;
};

export type AtualizarItemCarrinho = {
    quantidade: number;
};
