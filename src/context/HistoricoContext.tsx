import { useAuth } from "@/context/AuthContext";
import { getCompras } from "@/service/comprasService";
import { Compra } from "@/types/compra";
import { createContext, PropsWithChildren, use, useEffect, useState } from "react";

type HistoricoContextType = {
    compras: Compra[];
    loading: boolean;
    registrarCompra: (compra: Compra) => void;
};

const HistoricoContext = createContext<HistoricoContextType | null>(null);

export function useHistorico() {
    const value = use(HistoricoContext);
    if (!value) throw new Error("useHistorico precisa estar dentro do HistoricoProvider");
    return value;
}

function maisRecentePrimeiro(compras: Compra[]) {
    return [...compras].sort((a, b) => b.id - a.id);
}

async function buscarCompras() {
    try {
        return maisRecentePrimeiro(await getCompras());
    } catch {
        return [];
    }
}

export function HistoricoProvider({ children }: PropsWithChildren) {
    const { usuario } = useAuth();
    const usuarioId = usuario?.id ?? null;

    const [estado, setEstado] = useState<{ usuarioId: number; compras: Compra[] } | null>(null);

    const atual = usuarioId && estado?.usuarioId === usuarioId ? estado : null;
    const compras = atual?.compras ?? [];
    const loading = !!usuarioId && atual === null;

    useEffect(() => {
        if (!usuarioId) return;
        let ativo = true;
        buscarCompras().then((lista) => {
            if (ativo) setEstado({ usuarioId, compras: lista });
        });
        return () => {
            ativo = false;
        };
    }, [usuarioId]);

    function registrarCompra(compra: Compra) {
        setEstado((prev) => ({
            usuarioId: compra.usuarioId,
            compras: [compra, ...(prev?.usuarioId === compra.usuarioId ? prev.compras : [])],
        }));
    }

    return <HistoricoContext value={{ compras, loading, registrarCompra }}>{children}</HistoricoContext>;
}
