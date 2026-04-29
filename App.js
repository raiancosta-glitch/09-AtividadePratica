import { Text, View, StyleSheet, Linking, TouchableOpacity, Image } from 'react-native';

export default function App() {
  const abrirWhatsApp = () => {
    const numero = '5571997327404';
    const url = `https://wa.me/${numero}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Image source={require('./assets/SenaiLogo.png')} style={styles.logo} />
      <Text style={styles.titulo}>Raian Ueslei Silva Costa</Text>

      <Text style={styles.texto}>
        Linguagem favorita: C
      </Text>

      <TouchableOpacity onPress={abrirWhatsApp}>
        <Text style={styles.link}>WhatsApp</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1f1f1f',
  },
  titulo: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    color: 'white',
    fontSize: 18,
    marginBottom: 20,
  },
  link: {
    color: '#00ff40',
    fontSize: 18,
  },
  logo: {
    width: 450,
    height: 100,
    marginBottom: 20,
  }
});