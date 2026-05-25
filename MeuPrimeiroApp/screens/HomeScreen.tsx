import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

type Props = {
  goToProfile: () => void;
};

export default function HomeScreen({
  goToProfile,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Gamers Club Valorant
      </Text>

      <Image
        source={{
          uri: 'https://thumbs.dreamstime.com/b/babu%C3%ADno-do-beb%C3%AA-3096763.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.subtitle}>
        Bem-vindo ao GCV
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          🎖️ Rank: Imortal II ♦️
        </Text>

        <Text style={styles.cardText}>
          🔥 win streak: 27
        </Text>

        <Text style={styles.cardText}>
          🏆 Vitórias: 437
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={goToProfile}
      >
        <Text style={styles.buttonText}>
          Ver Perfil
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 20,
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },

  subtitle: {
    color: '#E2E8F0',
    fontSize: 18,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#1E293B',
    width: '100%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  cardText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#38BDF8',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 15,
  },

  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});