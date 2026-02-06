// App.tsx
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import { HomeScreen } from './src/presentation/screens/HomeScreen';
import { WordListScreen } from './src/presentation/screens/WordListScreen';
import { StudyScreen } from './src/presentation/screens/StudyScreen';

// Utils
import { initDatabase } from './src/data/db';
import { RootStackParamList } from './src/presentation/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  // Initialize System
  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase();
        // We can add an artificial delay here (for splash feeling) or open directly
        setIsDbReady(true);
      } catch (e) {
        console.error("Failed to initialize app:", e);
      }
    };
    setup();
  }, []);

  if (!isDbReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 20 }}>Setting up Enword...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">

          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }} // Hide header on the home screen
          />

          <Stack.Screen
            name="WordList"
            component={WordListScreen}
            options={{ title: 'My Dictionary' }}
          />

          <Stack.Screen
            name="Study"
            component={StudyScreen}
            options={{ title: 'Learning Session' }}
          />

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}