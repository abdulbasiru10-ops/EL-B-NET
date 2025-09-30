import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function HomeScreen({ navigation, route }) {
  const { agent } = route.params || { agent: 'Agent' };

  return (
    <View style={styles.container}>
      <Text variant='headlineMedium' style={styles.header}>Welcome, {agent}</Text>
      <Button mode='contained' style={styles.btn} onPress={() => navigation.navigate('Generate', { type: 'data' })}>
        Generate Data Card
      </Button>
      <Button mode='contained' style={styles.btn} onPress={() => navigation.navigate('Generate', { type: 'airtime' })}>
        Generate Airtime Card
      </Button>
      <Button mode='outlined' style={styles.btn} onPress={() => navigation.navigate('History')}>
        View History
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20 },
  header: { textAlign:'center', marginBottom:20 },
  btn: { marginTop:10 }
});
