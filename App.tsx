// App.tsx
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'; // NEW: Updated import
import { useEffect, useState } from 'react';
import { initDatabase } from './src/data/db';
import { SQLiteWordRepository } from './src/data/repositories/sqlite_word_repository';
import { Word } from './src/domain/entities/word';

export default function App() {
  const [term, setTerm] = useState('');
  const [definition, setDefinition] = useState('');
  const [words, setWords] = useState<Word[]>([]);

  // STATE: Controls whether the app is ready to render
  const [isDbInitialized, setIsDbInitialized] = useState(false);

  // 1. Initial Load (Async Safe Mode)
  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase(); // Wait for DB to be physically ready
        setIsDbInitialized(true); // Open the gates
        await loadWords(); // Now it's safe to fetch data
      } catch (e) {
        console.error("Critical DB Error:", e);
      }
    };
    setup();
  }, []);

  // 2. Load Data
  const loadWords = async () => {
    const data = await SQLiteWordRepository.getWords();
    setWords(data);
  };

  // 3. Add Data
  const handleAddWord = async () => {
    if (!term || !definition) return;

    const success = await SQLiteWordRepository.addWord(term, definition);
    if (success) {
      setTerm('');
      setDefinition('');
      loadWords();
    }
  };

  // LOADING SCREEN: Don't render UI until DB is ready
  if (!isDbInitialized) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10 }}>Initializing Database...</Text>
      </View>
    );
  }

  // MAIN APP UI
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Word (e.g. Apple)"
            value={term}
            onChangeText={setTerm}
          />
          <TextInput
            style={styles.input}
            placeholder="Definition (e.g. Elma)"
            value={definition}
            onChangeText={setDefinition}
          />
          <Button title="Add Word" onPress={handleAddWord} />
        </View>

        <FlatList
          data={words}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 50 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.term}>{item.term}</Text>
                <Text style={styles.definition}>{item.definition}</Text>
              </View>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          )}
        />

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  inputContainer: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9'
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  term: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  definition: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  status: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: 'hidden'
  },
});