// src/presentation/screens/StudyScreen.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const StudyScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>🧠 Study Session Logic will be here.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    text: { fontSize: 18, color: '#555' }
});