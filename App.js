import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const { height } = Dimensions.get('window');

export default function App() {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [estado, setEstado] = useState('Nuevo');

  const handleGuardar = () => {
    if (!nombre || !cantidad) {
      alert('Por favor completa todos los campos');
      return;
    }

    const nuevoRegistro = { nombre, cantidad, estado };
    console.log('Registro guardado:', nuevoRegistro);
    alert('Registro guardado');
    setNombre('');
    setCantidad('');
    setEstado('Nuevo');
  };

  const handleCancelar = () => {
    setNombre('');
    setCantidad('');
    setEstado('Nuevo');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <View style={styles.form}>
          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre del artículo"
            value={nombre}
            onChangeText={setNombre}
          />

          <Text style={styles.label}>Cantidad:</Text>
          <TextInput
            style={styles.input}
            placeholder="Cantidad"
            value={cantidad}
            onChangeText={setCantidad}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Estado:</Text>
          <Picker
            selectedValue={estado}
            onValueChange={(itemValue) => setEstado(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Nuevo" value="Nuevo" />
            <Picker.Item label="Usado" value="Usado" />
            <Picker.Item label="Malo" value="Malo" />
          </Picker>
        </View>

        <View style={styles.footer}>
          <Button title="Guardar" onPress={handleGuardar} />
          <Button title="Cancelar" onPress={handleCancelar} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 15,
  },
  form: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    marginVertical: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 12,
  },
  picker: {
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
});
