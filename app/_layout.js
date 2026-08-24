import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../lib/AuthContext';
import { GoalsProvider } from '../lib/GoalsContext';
import { colors } from '../constants/theme';

// <Stack.Protected guard={...}> (expo-router) affiche ou masque un groupe
// d'écrans selon une condition. Si le guard passe de true à false pendant
// qu'on est sur un de ces écrans, expo-router redirige automatiquement.
// C'est ce qui fait qu'on n'a pas besoin d'un router.replace('/login')
// manuel après le login/logout.
function RootNavigator() {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="add-goal"
          options={{
            presentation: 'modal',
            headerShown: true,
            title: 'Nouvel objectif',
            headerStyle: { backgroundColor: colors.background },
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <GoalsProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </GoalsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
