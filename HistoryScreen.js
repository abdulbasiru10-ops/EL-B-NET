import React, { useState, useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function HistoryScreen({ route }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (route.params?.newCard) {
      setHistory(prev => [route.params.newCard, ...prev]);
    }
  }, [route.params?.newCard]);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text variant='headlineMedium' style={{ marginBottom: 20, textAlign:'center' }}>History</Text>
      {history.length === 0 ? (
        <Text>No cards generated yet</Text>
      ) : (
        history.map((card, index) => (
          <View key={index} style={{ borderWidth:1, borderRadius:10, padding:15, marginBottom:15 }}>
            <Text style={{ fontWeight:'bold' }}>EL B-NET</Text>
            <Text>Type: {card.type}</Text>
            <Text>Network: {card.network}</Text>
            <Text>Amount/Bundle: {card.amount}</Text>
            <Text>PIN: {card.pin}</Text>
            <Text>Date: {card.date}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
