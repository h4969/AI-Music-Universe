
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the user's session when the application opens.
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("users/profile/");
        setUser(response.data);
      } catch (error) {
        localStorage.removeItem("access_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Login
  const login = async (username, password) => {
    const response = await api.post("users/login/", {
      username,
      password,
    });

    localStorage.setItem(
      "access_token",
      response.data.token
    );

    const profileResponse = await api.get("users/profile/");

    setUser(profileResponse.data);

    return profileResponse.data;
  };

  // Register
  const register = async (username, email, password) => {
    const response = await api.post("users/register/", {
      username,
      email,
      password,
    });

    return response.data;
  };

  // Logout
  const logout = async () => {
    try {
      if (localStorage.getItem("access_token")) {
        await api.post("users/logout/");
      }
    } finally {
      localStorage.removeItem("access_token");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Reusable authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
