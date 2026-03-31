import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { filmes } from "../../lib/filmes";

export default function Explorer() {
  const categorias = ["Todos", "Ação", "Drama", "Crime", "Aventura", "Terror", "Suspense", "Ficção Científica"]

  const [movies, setMovies] = useState(filmes)

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Ação');

  const moviesFiltered = movies
    .filter((filme) => filme.titulo.toLowerCase().includes(busca.toLowerCase()))
    .filter((filme) => categoria === "Todos" || filme.genero.some((g) => g.texto === categoria))


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Encontrar Filmes, Seriados, e mais..</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Sherlock Holmes"
          placeholderTextColor={"#BBB"}
          value={busca}
          onChangeText={setBusca}
        />
        <Ionicons style={{ position: "absolute", left: 24 }} name="search" size={24} color="white" />
      </View>

      <ScrollView
        style={{ width: "100%", marginLeft: 16, paddingVertical: 0 }}
        contentContainerStyle={{ gap: 8 }}
        horizontal
      >
        {categorias.map((valor, index) => (
          <TouchableOpacity
            key={valor + index}
            onPress={() => setCategoria(valor)}
            style={{ height: 26 }}
          >
            <Text
              style={{
                color: categoria === valor ? "#EF2D1A" : "white"
              }}
            >
              {valor}
            </Text>
            {categoria === valor &&
              <View
                style={{
                  backgroundColor: "#EF2D1A",
                  height: 4,
                  borderRadius: 2,
                  width: "50%"
                }}
              ></View>
            }
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        contentContainerStyle={{
          flexWrap: "wrap",
          flexDirection: "row",
          paddingHorizontal: 16,
          rowGap: 32,
        }}
      >
        {moviesFiltered.map((filme, index) => (
          <TouchableOpacity
            key={filme.id + index}
            style={{ ...styles.card }}
            onPress={() =>console.log(filme.id)}
          >
            <Image
              source={{ uri: filme.capa }}
              style={styles.image}
            />
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.textCard}>{filme.titulo.slice(0, 16)}...</Text>
              <Text style={styles.anoLancamento}>{filme.data_lancamento.slice(0, 4)}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#15141F",
    gap: 22,
    paddingTop: 16,
    paddingBottom: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "medium",
    color: "#FFF",
    marginHorizontal: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16
  },
  input: {
    flex: 1,
    backgroundColor: "#211F30",
    height: 44,
    borderRadius: 12,
    paddingHorizontal: 40,
    color: "white"
  },
  text: {
    color: "#fff",
    fontSize: 16
  },
  card: {
    width: "50%",
    gap: 8
  },
  textCard: {
    color: "white",
    width: "70%"
  },
  anoLancamento: {
    color: "gray",
    fontWeight: "600",
  },
  image: {
    width: "90%",
    height: 180,
    borderRadius: 16
  }
});
