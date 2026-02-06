// App.tsx
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { initDatabase } from './src/data/db'; // Import the db initializer we created

export default function App() {
  const [dbStatus, setDbStatus] = useState('Initializing Database...');

  useEffect(() => {
    // initDatabase returns a Promise (async)
    initDatabase()
      .then(() => {
        setDbStatus('Database Connected Successfully! ✅ (Modern API)');
        console.log('DB Connection Success');
      })
      .catch((e) => {
        setDbStatus('Database Error: ' + e);
        console.error(e);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{dbStatus}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginHorizontal: 20,
    color: '#333'
  }
});