// App.tsx
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { initDatabase } from './src/data/db';
import { SQLiteWordRepository } from './src/data/repositories/sqlite_word_repository';
import { Word } from './src/domain/entities/word';

export default function App() {
  const [term, setTerm] = useState('');
  const [definition, setDefinition] = useState('');
  const [words, setWords] = useState<Word[]>([]);

  // STATE: Controls whether the app is ready to render (Loading Guard)
  const [isDbInitialized, setIsDbInitialized] = useState(false);

  // EDIT MODE STATE: If null, we are adding. If number, we are editing that ID.
  const [editingId, setEditingId] = useState<number | null>(null);

  // 1. Initial Setup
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

  // 2. Load Data from Repository
  const loadWords = async () => {
    const data = await SQLiteWordRepository.getWords();
    setWords(data);
  };

  // 3. Handle Save (Add or Update)
  const handleSaveWord = async () => {
    if (!term || !definition) return;

    if (editingId) {
      // UPDATE MODE
      await SQLiteWordRepository.updateWordContent(editingId, term, definition);
      setEditingId(null); // Exit edit mode
    } else {
      // ADD MODE
      await SQLiteWordRepository.addWord(term, definition);
    }

    // Clear form and refresh list
    setTerm('');
    setDefinition('');
    loadWords();
  };

  // 4. Handle Delete
  const handleDelete = async (id: number) => {
    await SQLiteWordRepository.deleteWord(id);
    loadWords();
  };

  // 5. Enter Edit Mode
  const handleEditClick = (word: Word) => {
    setTerm(word.term);
    setDefinition(word.definition);
    setEditingId(word.id);
  };

  // LOADING SCREEN: Don't render UI until DB is ready to prevent NullPointerExceptions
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
          <Text style={styles.headerTitle}>
            {editingId ? 'Edit Word Mode' : 'New Word'}
          </Text>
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
          <View style={styles.buttonRow}>
            <Button
              title={editingId ? "Update Word" : "Add Word"}
              onPress={handleSaveWord}
              color={editingId ? "orange" : "#007AFF"}
            />
            {editingId && (
              <Button
                title="Cancel"
                onPress={() => { setEditingId(null); setTerm(''); setDefinition(''); }}
                color="gray"
              />
            )}
          </View>
        </View>

        <FlatList
          data={words}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 50 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Touchable area to trigger Edit Mode */}
              <TouchableOpacity onPress={() => handleEditClick(item)} style={{ flex: 1 }}>
                <View>
                  <Text style={styles.term}>{item.term}</Text>
                  <Text style={styles.definition}>{item.definition}</Text>
                </View>
              </TouchableOpacity>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.status}>{item.status}</Text>

                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  style={styles.deleteButton}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  inputContainer: { padding: 20, backgroundColor: '#fff', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  headerTitle: { marginBottom: 10, fontWeight: 'bold', color: '#555', fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, marginBottom: 10, borderRadius: 8, backgroundColor: '#f9f9f9' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 15, marginHorizontal: 20, marginBottom: 10, borderRadius: 12, borderLeftWidth: 5, borderLeftColor: '#007AFF', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  term: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  definition: { fontSize: 16, color: '#666', marginTop: 4 },
  status: { fontSize: 12, color: '#007AFF', fontWeight: '600', backgroundColor: '#E3F2FD', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden' },
  deleteButton: { marginTop: 10, backgroundColor: '#FF3B30', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 5 },
  deleteText: { color: 'white', fontSize: 12, fontWeight: 'bold' }
});