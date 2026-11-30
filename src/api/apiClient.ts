import { lerToken, limparSessao } from "@/api/sessaoStorage";
import { create, isAxiosError } from "axios";

const apiClient = create({
    baseURL: "https://api-loja-202z.onrender.com/",
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.request.use(async (config) => {
    const token = await lerToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

let aoExpirarSessao: (() => void) | null = null;

export function definirAoExpirarSessao(callback: (() => void) | null) {
    aoExpirarSessao = callback;
}

apiClient.interceptors.response.use(undefined, async (error) => {
    if (
        isAxiosError(error) &&
        error.response?.status === 401 &&
        error.config?.headers?.Authorization &&
        error.config.url !== "/login"
    ) {
        await limparSessao();
        aoExpirarSessao?.();
    }
    return Promise.reject(error);
});

export default apiClient;
