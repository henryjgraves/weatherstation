import React, { createContext, useContext, useState, ReactNode } from "react";

// Define the shape of the context state
interface AuthContextType {
  isAuthenticated: boolean;
  user: { username: string } | null;
  login: (username: string) => void;
  logout: () => void;
}

// Create the context with a default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook to use the context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Provider component
interface AuthProviderProps extends React.PropsWithChildren {
  initialUser?: { username: string };
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children, initialUser }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!initialUser);
  const [user, setUser] = useState<{ username: string } | null>(initialUser ? { username: initialUser.username } : null);

  const login = (username: string) => {
    setUser({ username });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const contextValue: AuthContextType = {
    isAuthenticated,
    user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
