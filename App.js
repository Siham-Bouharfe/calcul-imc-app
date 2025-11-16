import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function IMCScreen() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);

  const calculerIMC = () => {
    if (!poids || !taille) return;

    const tailleM = taille / 100;
    const resultat = (poids / (tailleM * tailleM)).toFixed(2);
    setImc(resultat);
  };

    const getImageForIMC = (value) => {
    if (value < 18.5) return require('../calcul-imc/images/maigre.png');
    if (value < 25) return require('../calcul-imc/images/normal.png');
    if (value < 30) return require('../calcul-imc/images/surpoids.png');
    if (value < 40) return require('../calcul-imc/images/obese.png');
    return require('../calcul-imc/images/t_obese.png');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>IMC For II-Master BDCC 1</Text>

      <Image
        source={require('../calcul-imc/images/imc.png')}
        style={styles.smallImage}
      />

      <View style={styles.row}>
        <Text style={styles.label}>Poids</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={poids}
          onChangeText={setPoids}
        />
        <Text style={styles.unit}>Kg</Text>
      </View>

      {/* TAILLE */}
      <View style={styles.row}>
        <Text style={styles.label}>Taille</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={taille}
          onChangeText={setTaille}
        />
        <Text style={styles.unit}>Cm</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={calculerIMC}>
        <Text style={styles.buttonText}>Calculer IMC</Text>
      </TouchableOpacity>

      {imc && (
        <Text style={styles.result}>Votre IMC est: {imc}</Text>
      )}

      {imc && (
        <Image
          source={getImageForIMC(imc)}
          style={styles.imcImage}
        />
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f7eefc'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 20,
  },

  smallImage: {
    width: 160,
    height: 40,
    marginBottom: 25,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    width: '100%',
    justifyContent: 'space-between',
  },

  label: {
    fontSize: 18,
    width: '25%',
  },

  input: {
    borderBottomWidth: 1,
    borderColor: '#000',
    width: '40%',
    fontSize: 20,
    textAlign: 'center',
  },

  unit: {
    fontSize: 18,
    width: '20%',
    textAlign: 'right',
  },

  button: {
    backgroundColor: '#6b4ce6',
    padding: 12,
    borderRadius: 25,
    width: 200,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  result: {
    marginTop: 25,
    fontSize: 20,
    fontWeight: 'bold',
  },

  imcImage: {
    width: 100,
    height: 190,
    marginTop: 10,
  },
});
