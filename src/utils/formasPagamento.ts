import { FormaPagamentoId } from "@/types/compra";

export const NOMES_PAGAMENTO: Record<FormaPagamentoId, string> = {
    pix: "Pix",
    cartao: "Cartão de crédito",
    boleto: "Boleto",
};
