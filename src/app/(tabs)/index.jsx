
import { Text, View } from "react-native";
import { filmes } from "../../lib/filmes";
import { styles } from "../../styles/home";
import { Image } from "expo-image";
export default function App() {
  const destacado = filmes[0];

  return (
    <View style={styles.container}>
      <View>
        <Text>Stream</Text>
        <Text>Em todo lugar</Text>
      </View>

      <Image
       source={destacado.capa}
        style={{ width: "100%", height: 300 }}
      />
    </View>
  )

  
}
