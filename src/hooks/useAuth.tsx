import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('trove_auth') === 'true';
  });

  const login = async (email: string, _password: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    localStorage.setItem('trove_auth', 'true');
    localStorage.setItem('trove_email', email);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('trove_auth');
    localStorage.removeItem('trove_email');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
