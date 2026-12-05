import { createContext, useContext, useEffect, useState } from 'react';
import { api, type User } from '../api';

interface AuthValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; department?: string }) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const token = localStorage.getItem('campus_token');
    if (!token) { setUser(null); setLoading(false); return; }
    try {
      const { data } = await api.get<User>('/auth/profile');
      setUser(data);
    } catch {
      localStorage.removeItem('campus_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('campus_token', data.token);
    setUser(data.user);
  }

  async function register(data: { name: string; email: string; password: string; department?: string }) {
    const response = await api.post('/auth/register', data);
    localStorage.setItem('campus_token', response.data.token);
    setUser(response.data.user);
  }

  function logout() {
    localStorage.removeItem('campus_token');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
