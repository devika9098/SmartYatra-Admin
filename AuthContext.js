import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    if (email === 'admin@smartyatra.com' && password === 'admin123') {
      setCurrentUser({ 
        email: email, 
        uid: '123',
        displayName: 'Admin'
      });
      return { user: { email: email } };
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = async () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ❌ YE LINE HATA DO (Line 45):
// export { AuthProvider, useAuth };