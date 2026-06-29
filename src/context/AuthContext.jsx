import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('creai-user');
    const authed = localStorage.getItem('creai-auth') === 'true';
    if (stored && authed) {
      try {
        const parsed = JSON.parse(stored);
        const { password: _, ...safeUser } = parsed;
        setUser(safeUser);
      } catch {
        localStorage.removeItem('creai-user');
        localStorage.removeItem('creai-auth');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((email, password) => {
    const stored = JSON.parse(localStorage.getItem('creai-user') || 'null');
    if (!stored) return { ok: false, error: 'No account found. Please sign up first.' };
    if (stored.email !== email.trim().toLowerCase()) return { ok: false, error: 'Invalid email or password.' };
    if (stored.password !== password) return { ok: false, error: 'Invalid email or password.' };
    const { password: _, ...safeUser } = stored;
    localStorage.setItem('creai-auth', 'true');
    setUser(safeUser);
    return { ok: true };
  }, []);

  const signup = useCallback((data) => {
    const userData = {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
      organization: data.organization?.trim() || '',
      accountType: data.accountType || 'Both',
      role: 'Portfolio Manager',
    };
    localStorage.setItem('creai-user', JSON.stringify(userData));
    localStorage.setItem('creai-auth', 'true');
    const { password: _, ...safeUser } = userData;
    setUser(safeUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('creai-auth');
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    const stored = JSON.parse(localStorage.getItem('creai-user') || '{}');
    const updated = { ...stored, ...updates };
    localStorage.setItem('creai-user', JSON.stringify(updated));
    const { password: _, ...safeUser } = updated;
    setUser(safeUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
