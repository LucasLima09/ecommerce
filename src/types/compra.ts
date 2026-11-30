import { ItemCarrinho } from "./carrinho";
import { Usuario } from "./usuario";

export type FormaPagamentoId = "pix" | "cartao" | "boleto";

export type FormaPagamento = {
    id: FormaPagamentoId;
    nome: string;
};

export type StatusCompra = "confirmada";

export type Compra = {
    id: number;
    usuarioId: Usuario["id"];
    itens: ItemCarrinho[];
    quantidadeTotal: number;
    total: number;
    formaPagamento: FormaPagamentoId;
    status: StatusCompra;
    criadaEm: string;
};

export type NovaCompra = {
    formaPagamento: FormaPagamentoId;
};
