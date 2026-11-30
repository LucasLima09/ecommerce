import { ErroApi } from "@/types/api";
import { isAxiosError } from "axios";

export function getMensagemErroApi(error: unknown, padrao = "Algo deu errado. Tente novamente."): string {
    if (isAxiosError<ErroApi>(error)) {
        const mensagem = error.response?.data?.erro;
        if (mensagem) return mensagem;
        if (!error.response) return "Sem conexão. Verifique sua internet e tente novamente.";
    }
    return padrao;
}
