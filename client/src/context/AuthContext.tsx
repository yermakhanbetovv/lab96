import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginRequest, logoutRequest, meRequest, registerRequest } from '../api/auth';
import { User } from '../types/models';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (payload: { username?: string; email?: string; password: string }) => Promise<void>;
  register: (form: FormData) => Promise<void>;
  logout: () => Promise<void>;
};
const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return setLoading(false);
    meRequest().then(setUser).finally(() => setLoading(false));
  }, []);

  const login = async (payload: { username?: string; email?: string; password: string }) => {
    const data = await loginRequest(payload);
    localStorage.setItem('token', data.token || '');
    setUser(data);
  };
  const register = async (form: FormData) => {
    const data = await registerRequest(form);
    localStorage.setItem('token', data.token || '');
    setUser(data);
  };
  const logout = async () => {
    await logoutRequest();
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
