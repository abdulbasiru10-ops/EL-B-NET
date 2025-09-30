import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';

export default function GenerateScreen({ route, navigation }) {
  const { type } = route.params;
  const [network, setNetwork] = useState('');
  const [amount, setAmount] = useState('');
  const [bundle, setBundle] = useState('');
  const [pin, setPin] = useState(null);

  const generatePin = () => {
    const newPin = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    setPin(newPin.match(/.{1,4}/g).join('-'));
  };

  const handleSaveToHistory = () => {
    navigation.navigate('History', { newCard: { type, network, amount: amount || bundle, pin, date: new Date().toLocaleString() } });
  };

  useFocusEffect(
    React.useCallback(() => {
      setPin(null);
      setNetwork('');
      setAmount('');
      setBundle('');
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text variant='headlineSmall' style={{ marginBottom: 8 }}>Generate {type === 'data' ? 'Data' : 'Airtime'} Card</Text>
      <TextInput label='Network (e.g. MTN)' value={network} onChangeText={setNetwork} style={styles.input} />
      {type === 'airtime' ? (
        <TextInput label='Amount (e.g. 500)' keyboardType='numeric' value={amount} onChangeText={setAmount} style={styles.input} />
      ) : (
        <TextInput label='Bundle (e.g. 1.5GB/30days)' value={bundle} onChangeText={setBundle} style={styles.input} />
      )}

      <Button mode='contained' onPress={generatePin} style={styles.button}>Generate PIN</Button>

      {pin ? (
        <>
          <View style={styles.cardPreview}>
            <Text variant='titleLarge' style={{ textAlign:'center' }}>EL B-NET</Text>
            <Text style={{ textAlign:'center', marginVertical:5 }}>{type === 'data' ? 'Data Card' : 'Airtime Card'}</Text>
            <Text style={{ textAlign:'center', marginVertical:5 }}>{network} - {amount || bundle}</Text>
            <Text style={{ textAlign:'center', marginVertical:5, fontWeight:'bold' }}>PIN: {pin}</Text>
          </View>
          <Button mode='contained' onPress={handleSaveToHistory} style={{ marginTop: 10 }}>Save to History</Button>
        </>
      ) : null}

      <Button mode='text' onPress={() => navigation.goBack()} style={{ marginTop: 10 }}>Back</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20 },
  input: { marginBottom:12 },
  button: { marginTop:6 },
  cardPreview: { marginTop:20, padding:15, borderWidth:1, borderRadius:8 }
});
