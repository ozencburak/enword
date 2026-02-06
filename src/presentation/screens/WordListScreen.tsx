// src/presentation/screens/WordListScreen.tsx
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SQLiteWordRepository } from '../../data/repositories/sqlite_word_repository';
import { Word } from '../../domain/entities/word';

export const WordListScreen = () => {
    const [term, setTerm] = useState('');
    const [definition, setDefinition] = useState('');
    const [words, setWords] = useState<Word[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        loadWords();
    }, []);

    const loadWords = async () => {
        const data = await SQLiteWordRepository.getWords();
        setWords(data);
    };

    const handleSaveWord = async () => {
        if (!term || !definition) return;

        if (editingId) {
            await SQLiteWordRepository.updateWordContent(editingId, term, definition);
            setEditingId(null);
        } else {
            await SQLiteWordRepository.addWord(term, definition);
        }

        setTerm('');
        setDefinition('');
        loadWords();
    };

    const handleDelete = async (id: number) => {
        await SQLiteWordRepository.deleteWord(id);
        loadWords();
    };

    const handleEditClick = (word: Word) => {
        setTerm(word.term);
        setDefinition(word.definition);
        setEditingId(word.id);
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <View style={styles.inputContainer}>
                <Text style={styles.headerTitle}>
                    {editingId ? 'Edit Word Mode' : 'Dictionary Management'}
                </Text>
                <TextInput
                    style={styles.input}
                    placeholder="Word (e.g. Apple)"
                    value={term}
                    onChangeText={setTerm}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Definition (e.g. A red fruit)"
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
                contentContainerStyle={{ paddingBottom: 20 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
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
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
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