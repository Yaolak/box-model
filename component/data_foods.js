import { View, Text, Image } from "react-native";
import { styles } from "../style/mystyle4.js";

export default function Student({ name, image }) {
  return (
    <View style={styles.menuBlockRow}>
      <Image source={image} style={styles.menuImage} />
      <Text style={styles.menuText}>{name}</Text>
    </View>
  );
}
