import { cores, espaco, fonte, raio } from "@/theme";
import { Produto } from "@/types/produto";
import { formatarPreco } from "@/utils/formatarPreco";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

type ProdutoCardProps = {
    produto: Produto;
    nomeCategoria?: string;
    onAddToCart?: (produto: Produto) => Promise<boolean>;
    onPress?: (produto: Produto) => void;
};

type EstadoBotao = "parado" | "adicionando" | "adicionado";

const DURACAO_CONFIRMACAO = 1600;

export default function ProdutoCard({ produto, nomeCategoria, onAddToCart, onPress }: ProdutoCardProps) {
    const semEstoque = produto.estoque <= 0;
    const [estado, setEstado] = useState<EstadoBotao>("parado");

    useEffect(() => {
        if (estado !== "adicionado") return;
        const timer = setTimeout(() => setEstado("parado"), DURACAO_CONFIRMACAO);
        return () => clearTimeout(timer);
    }, [estado]);

    async function adicionar() {
        if (!onAddToCart || estado === "adicionando") return;
        setEstado("adicionando");
        const ok = await onAddToCart(produto);
        setEstado(ok ? "adicionado" : "parado");
    }

    const bloqueado = semEstoque || estado === "adicionando";

    return (
        <View style={styles.card}>
            <Pressable
                style={({ pressed }) => pressed && styles.cardPressed}
                onPress={() => onPress?.(produto)}
                accessibilityRole="button"
                accessibilityLabel={`Ver detalhes de ${produto.nome}`}
            >
                <View style={styles.imagemBox}>
                    <Image
                        source={{ uri: produto.imagem }}
                        style={styles.image}
                        contentFit="cover"
                        transition={200}
                    />
                    <View style={styles.selos}>
                        <View style={styles.seloCategoria}>
                            <Text style={styles.seloCategoriaTexto} numberOfLines={1}>
                                {nomeCategoria ?? produto.categoria}
                            </Text>
                        </View>
                        {semEstoque && (
                            <View style={styles.selo}>
                                <Text style={styles.seloTexto}>Esgotado</Text>
                            </View>
                        )}
                    </View>
                </View>

                <View style={styles.content}>
                    <Text style={styles.name} numberOfLines={2}>
                        {produto.nome}
                    </Text>
                </View>
            </Pressable>

            <View style={styles.footer}>
                <Text style={styles.price} numberOfLines={1} adjustsFontSizeToFit>
                    {formatarPreco(produto.preco)}
                </Text>

                <Pressable
                    style={({ pressed }) => [
                        styles.button,
                        estado === "adicionado" && styles.buttonSucesso,
                        semEstoque && styles.buttonDisabled,
                        pressed && !bloqueado && styles.buttonPressed,
                    ]}
                    onPress={adicionar}
                    hitSlop={4}
                    disabled={bloqueado}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: bloqueado, busy: estado === "adicionando" }}
                    accessibilityLabel={
                        semEstoque
                            ? "Produto indisponível"
                            : estado === "adicionado"
                              ? `${produto.nome} adicionado ao carrinho`
                              : `Adicionar ${produto.nome} ao carrinho`
                    }
                >
                    {estado === "adicionando" ? (
                        <ActivityIndicator size="small" color={cores.primariaTexto} />
                    ) : (
                        <Ionicons
                            name={estado === "adicionado" ? "checkmark" : semEstoque ? "close" : "add"}
                            size={22}
                            color={cores.primariaTexto}
                        />
                    )}
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: cores.superficie,
        borderRadius: raio.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: cores.borda,
    },
    cardPressed: {
        opacity: 0.9,
    },
    imagemBox: {
        backgroundColor: cores.neutroAtivo,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        aspectRatio: 1,
    },
    selos: {
        position: "absolute",
        top: espaco.sm,
        left: espaco.sm,
        right: espaco.sm,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: espaco.xs,
    },
    seloCategoria: {
        maxWidth: "100%",
        backgroundColor: "rgba(255,255,255,0.88)",
        paddingHorizontal: espaco.sm,
        paddingVertical: espaco.xs,
        borderRadius: raio.pill,
    },
    seloCategoriaTexto: {
        color: cores.texto,
        fontSize: fonte.mini,
        fontWeight: "600",
        textTransform: "capitalize",
    },
    selo: {
        backgroundColor: cores.primaria,
        paddingHorizontal: espaco.sm,
        paddingVertical: espaco.xs,
        borderRadius: raio.pill,
    },
    seloTexto: {
        color: cores.primariaTexto,
        fontSize: fonte.mini,
        fontWeight: "700",
    },
    content: {
        paddingHorizontal: espaco.md,
        paddingTop: espaco.md,
    },
    name: {
        fontSize: fonte.produto,
        lineHeight: 20,
        fontWeight: "600",
        color: cores.texto,
        minHeight: 40,
    },
    footer: {
        paddingHorizontal: espaco.md,
        paddingTop: espaco.sm,
        paddingBottom: espaco.md,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: espaco.sm,
        marginTop: "auto",
    },
    price: {
        flex: 1,
        fontSize: fonte.preco,
        fontWeight: "700",
        letterSpacing: -0.3,
        color: cores.texto,
    },
    button: {
        width: 40,
        height: 40,
        borderRadius: raio.pill,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: cores.primaria,
    },
    buttonSucesso: {
        backgroundColor: cores.sucesso,
    },
    buttonPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.94 }],
    },
    buttonDisabled: {
        backgroundColor: cores.desabilitado,
    },
});
