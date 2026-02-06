// src/presentation/screens/HomeScreen.tsx
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enword 🇬🇧</Text>
            <Text style={styles.subtitle}>Master your vocabulary.</Text>

            {/* Button 1: Go to Learning Mode */}
            <TouchableOpacity
                style={[styles.button, styles.primaryButton]}
                onPress={() => navigation.navigate('Study')}
            >
                <Text style={styles.buttonText}>Start Learning</Text>
            </TouchableOpacity>

            {/* Button 2: Go to Dictionary Management */}
            <TouchableOpacity
                style={[styles.button, styles.secondaryButton]}
                onPress={() => navigation.navigate('WordList')}
            >
                <Text style={[styles.buttonText, styles.secondaryButtonText]}>My Dictionary (CRUD)</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5', padding: 20 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#333', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#666', marginBottom: 40 },
    button: { width: '100%', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
    primaryButton: { backgroundColor: '#007AFF', shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    secondaryButton: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
    buttonText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
    secondaryButtonText: { color: '#333' }
});