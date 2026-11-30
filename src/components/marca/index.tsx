import { Image, ImageStyle } from "expo-image";
import { StyleProp } from "react-native";

const PROPORCAO_LOGO = 1849 / 349;
const PROPORCAO_SIMBOLO = 554 / 516;

export function LogoBranco({ style }: { style?: StyleProp<ImageStyle> }) {
    return (
        <Image
            source={require("@/assets/images/logo-attura-branco.png")}
            style={[{ aspectRatio: PROPORCAO_LOGO }, style]}
            contentFit="contain"
            accessibilityLabel="ATTURA"
        />
    );
}

export function SimboloA({ style }: { style?: StyleProp<ImageStyle> }) {
    return (
        <Image
            source={require("@/assets/images/simbolo-a.png")}
            style={[{ aspectRatio: PROPORCAO_SIMBOLO }, style]}
            contentFit="contain"
            accessible={false}
        />
    );
}
