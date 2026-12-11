
import { createContext, useContext, useState } from "react";
import { authAPI, getToken, saveToken, removeToken } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(getToken())
  );

  const [loading, setLoading] = useState(false);

  // Save the logged-in user's details and token
  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await authAPI.login(credentials);

      saveToken(response.access_token);

      const userData = response.user;

      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);

      return userData;
    } finally {
      setLoading(false);
    }
  };

  // Register a new account
  const register = async (userData) => {
    return await authAPI.register(userData);
  };

  // Clear authentication data during logout
  const logout = () => {
    removeToken();
    localStorage.removeItem("user");
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
