import React, { useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import logo from '../assets/logo.png';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (username === 'agent' && password === '1234') {
      navigation.replace('Home', { agent: username });
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
      <Text variant='headlineMedium' style={styles.title}>EL B-NET</Text>
      <TextInput
        label='Username'
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
      <TextInput
        label='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
      <Button mode='contained' onPress={handleLogin} style={styles.button}>
        Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  logo: { width: 120, height: 120, resizeMode: 'contain', alignSelf: 'center', marginBottom: 10 },
  title: { textAlign: 'center', marginBottom: 20 },
  input: { marginBottom: 10 },
  button: { marginTop: 6 }
});
