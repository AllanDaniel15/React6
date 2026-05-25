import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { router } from 'expo-router';

export default function MenuScreen() {
  return (
    <View style={styles.container}>
        <Image
              source={{
                uri: ' ',
              }}
              style={styles.image}
            />
      <Text style={styles.title}>
        Gamers Club Valorant
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push('/(tabs)')}
      >
        <Text style={styles.cardText}>
          👾 Ver Perfil
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>
          🏆 Ranking
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>
          ⚙️ Configurações
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>
          Voltar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 34,
    color: '#A855F7',
    fontWeight: 'bold',
    marginBottom: 30,
  },

  card: {
    width: '100%',
    backgroundColor: '#1F2937',
    padding: 22,
    borderRadius: 18,
    marginBottom: 15,
  },

  cardText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  backButton: {
    marginTop: 20,
    backgroundColor: '#EF4444',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 15,
  },

  backText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
});