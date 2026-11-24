import React, { createContext, useContext, useState, useEffect } from 'react';
import { portfolioApi } from '../services/api';

interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  login: (u: string, p: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem('portfolio_admin_token');
    const storedUser = localStorage.getItem('portfolio_admin_user');
    if (token) {
      setIsAuthenticated(true);
      setUsername(storedUser || 'admin');
    }
    setIsLoading(false);
  }, []);

  const login = async (u: string, p: string) => {
    const res = await portfolioApi.adminLogin(u, p);
    setIsAuthenticated(true);
    setUsername(res.username || u);
    localStorage.setItem('portfolio_admin_user', res.username || u);
  };

  const logout = () => {
    localStorage.removeItem('portfolio_admin_token');
    localStorage.removeItem('portfolio_admin_user');
    setIsAuthenticated(false);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
