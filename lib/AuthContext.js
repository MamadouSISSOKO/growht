import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiFetch, getToken, setToken, clearToken } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Au lancement de l'app : on regarde si un token est déjà stocké
  // (utilisateur déjà connecté lors d'une session précédente).
  useEffect(() => {
    (async () => {
      const stored = await getToken();
      setTokenState(stored);
      setLoading(false);
    })();
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await apiFetch('/auth/login', { method: 'POST', body: { email, password } });
    await setToken(data.token);
    setTokenState(data.token);
  }, []);

  const register = useCallback(async (email, password) => {
    const data = await apiFetch('/auth/register', { method: 'POST', body: { email, password } });
    await setToken(data.token);
    setTokenState(data.token);
  }, []);

  const logout = useCallback(async () => {
    await clearToken();
    setTokenState(null);
  }, []);

  return (
    <AuthContext.Provider value={{ loading, isAuthenticated: !!token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé à l\'intérieur de <AuthProvider>');
  return ctx;
}
