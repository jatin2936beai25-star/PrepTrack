import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_USER = {
  name: 'Jatin Kainth',
  username: 'admin',
  email: 'jatin.kainth@dtu.ac.in',
  college: 'Delhi Technological University (DTU)',
  degree: 'B.Tech CSE (2026)',
  cgpa: '8.85',
  targetRole: 'Software Development Engineer',
};

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('pt_auth') === 'true';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('pt_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  useEffect(() => {
    localStorage.setItem('pt_auth', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('pt_user', JSON.stringify(user));
  }, [user]);

  const login = (username, password) => {
    // Demo credential validation (accepts preptrack, preptrack@123, or user-set password)
    const validPasswords = ['preptrack', 'preptrack@123', 'admin@123', user?.password].filter(Boolean);
    if (username.trim().toLowerCase() === 'admin' && validPasswords.includes(password)) {
      setIsAuthenticated(true);
      setUser((prev) => ({
        ...prev,
        username,
        name: prev.name || 'Jatin Kainth',
      }));
      return { success: true };
    }
    return {
      success: false,
      error: 'Invalid credentials. Use admin / preptrack@123 for demo.',
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('pt_auth');
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => ({ ...prev, ...updatedFields }));
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;

