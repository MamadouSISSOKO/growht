import * as SecureStore from 'expo-secure-store';

// Le pendant mobile de src/config/prisma.js côté backend : un seul endroit
// qui sait comment parler au serveur, réutilisé par tout le reste de l'app.

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const TOKEN_KEY = 'growht:token';

// expo-secure-store chiffre les données (Keychain sur iOS, Keystore sur
// Android) — contrairement à AsyncStorage qui stocke en clair. Un JWT donne
// accès au compte de l'utilisateur, donc il mérite ce traitement.
export async function getToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function setToken(token) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function apiFetch(path, options = {}) {
  const token = await getToken();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || 'Erreur réseau');
  }

  return data;
}
