import { useState, useCallback, useEffect, createContext, useContext, type ReactNode } from 'react';
import { hashPassword } from '../utils/crypto';

const API_BASE = '/api/auth';
const TOKEN_KEY = 'linkverse_token';

interface AuthContextValue {
  isAuthenticated: boolean;
  isSetupComplete: boolean;
  loading: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  setupPassword: (password: string) => Promise<void>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY);
}

function setToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    fetch(`${API_BASE}/status`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then(res => res.json())
      .then((data: { isSetup: boolean; isAuthenticated: boolean }) => {
        setIsSetupComplete(data.isSetup);
        setIsAuthenticated(data.isAuthenticated);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (password: string): Promise<boolean> => {
    const passwordHash = await hashPassword(password);
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passwordHash }),
    });
    if (res.ok) {
      const { token } = await res.json();
      setToken(token);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    const token = getToken();
    if (token) {
      fetch(`${API_BASE}/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(console.error);
    }
    clearToken();
    setIsAuthenticated(false);
  }, []);

  const setupPassword = useCallback(async (password: string) => {
    const passwordHash = await hashPassword(password);
    const res = await fetch(`${API_BASE}/setup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passwordHash }),
    });
    if (res.ok) {
      const { token } = await res.json();
      setToken(token);
      setIsAuthenticated(true);
      setIsSetupComplete(true);
    }
  }, []);

  const changePassword = useCallback(async (oldPassword: string, newPassword: string): Promise<boolean> => {
    const token = getToken();
    const oldHash = await hashPassword(oldPassword);
    const newHash = await hashPassword(newPassword);
    const res = await fetch(`${API_BASE}/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ oldHash, newHash }),
    });
    return res.ok;
  }, []);

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      isSetupComplete,
      loading,
      login,
      logout,
      setupPassword,
      changePassword,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
