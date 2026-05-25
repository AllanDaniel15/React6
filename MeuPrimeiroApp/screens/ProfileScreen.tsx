import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

type Props = {
  goBack: () => void;
};

export default function ProfileScreen({
  goBack,
}: Props) {
    
  return (
    <View style={styles.container}>
         <Image
                source={{
                  uri: 'https://i0.wp.com/omeudiadia.com.br/wp-content/uploads/2022/04/gato-feio.webp?h=500&ssl=1',
                }}
                style={styles.image}
              />
      <Text style={styles.title}>
        Perfil Do Valorant
      </Text>

      <View style={styles.card}>
        <Text style={styles.name}>
          RegenteCamera872
        </Text>

        <Text style={styles.info}>
          🪖 Nível: 113
        </Text>

        <Text style={styles.info}>
          ☠️ Kills: 3761
        </Text>

        <Text style={styles.info}>
          🎯 KDA: 1,79
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={goBack}
      >
        <Text style={styles.buttonText}>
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#A855F7',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#1F2937',
    width: '100%',
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
  },

  name: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  info: {
    color: '#D1D5DB',
    fontSize: 18,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#A855F7',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 15,
  },

  buttonText: {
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