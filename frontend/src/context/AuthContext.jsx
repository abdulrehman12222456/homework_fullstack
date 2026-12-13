import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api.me();
      setUser(data.user || null);
      setProfessional(data.professional || null);
      return data.user || null;
    } catch {
      setUser(null);
      setProfessional(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(
    async (credentials) => {
      await api.login(credentials);
      return refresh();
    },
    [refresh]
  );

  const registerCustomer = useCallback(
    async (form) => {
      await api.registerCustomer(form);
      return refresh();
    },
    [refresh]
  );

  const registerProfessional = useCallback(
    async (form) => {
      await api.registerProfessional(form);
      return refresh();
    },
    [refresh]
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } finally {
      setUser(null);
      setProfessional(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      professional,
      setProfessional,
      loading,
      login,
      logout,
      registerCustomer,
      registerProfessional,
      refresh,
    }),
    [user, professional, loading, login, logout, registerCustomer, registerProfessional, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export function dashboardPath(user) {
  return user?.role === 'professional' ? '/pro/dashboard' : '/dashboard';
}
