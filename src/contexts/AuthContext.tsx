import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'vendor' | 'admin' | 'customer';
  shopName?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'vendor' | 'admin' | 'customer') => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: 'vendor' | 'admin' | 'customer') => {
    setUser({
      id: '1',
      name: role === 'vendor' ? 'John\'s Shop' : role === 'admin' ? 'Admin' : 'Customer',
      email,
      role,
      shopName: role === 'vendor' ? 'John\'s Electronics' : undefined,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
