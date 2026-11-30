import { FadeInDown } from "react-native-reanimated";

export const entradaItem = (index: number) => FadeInDown.duration(350).delay(Math.min(index, 8) * 60);
