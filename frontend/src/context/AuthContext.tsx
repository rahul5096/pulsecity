import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, UserRole } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, role: UserRole, token: string) => void;
  logout: () => void;
  isAdmin: boolean;
  isOperator: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('pulsecity_auth');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string, role: UserRole, token: string) => {
    const authData: AuthUser = { username, role, token };
    setUser(authData);
    localStorage.setItem('pulsecity_auth', JSON.stringify(authData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pulsecity_auth');
  };

  const isAdmin = user?.role === 'ROLE_ADMIN';
  const isOperator = user?.role === 'ROLE_OPERATOR' || isAdmin;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isOperator }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
