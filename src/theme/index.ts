export const cores = {
    fundo: "#F7F7F4",
    superficie: "#FFFFFF",
    texto: "#171717",
    textoSecundario: "#5E605A",
    textoSuave: "#8A8C85",
    borda: "#E3E4DF",
    bordaForte: "#BFC0BA",
    primaria: "#171717",
    primariaTexto: "#FFFFFF",
    desabilitado: "#C9CAC4",
    sucesso: "#2F6B4F",
    sucessoFundo: "#E6EFE9",
    erro: "#B3261E",
    neutroAtivo: "#EDEDE8",
    cartaoDegrade: "#ECEBE4",
    textoInverso: "rgba(255,255,255,0.68)",
    bordaInversa: "rgba(255,255,255,0.28)",
    superficieInversaAtiva: "rgba(255,255,255,0.1)",
} as const;

export const espaco = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    tela: 20,
} as const;

export const raio = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    pill: 999,
} as const;

export const fonte = {
    mini: 11,
    legenda: 12,
    pequeno: 14,
    produto: 15,
    corpo: 16,
    preco: 17,
    subtitulo: 18,
    secao: 22,
    titulo: 26,
} as const;

export const TOQUE_MIN = 44;

export const sombra = {
    suave: {
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
} as const;

export const larguraConteudo = {
    width: "100%",
    maxWidth: 960,
    alignSelf: "center",
} as const;
