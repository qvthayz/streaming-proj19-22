import { View, Text } from 'react-native'
import { styles } from "../../styles/home";
import { filmes } from '../../lib/filmes';


export default function App() {
  const destacado = filmes[0];


  function irExplorer() {
    router.push("/explorer")
  }

  return (
    <View style={styles.container}>
      <View>
        <Text>Configurações</Text>
        <Text> Perfil da conta</Text>
      </View>
    </View>

    

    


    
  )
}
