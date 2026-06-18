import { useState, useCallback, useEffect } from "react";
import api from "../api";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkAuth = useCallback(() => {
    const token = localStorage.getItem("auth_token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      setIsAuthenticated(true);
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = useCallback(
    async (username, password, deviceName = "Web Browser") => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api.post("/v1/auth/login", {
          username,
          password,
          device_name: deviceName,
          device_type: "web",
        });

        if (response.data?.data?.token) {
          const { token, user: userData } = response.data.data;
          localStorage.setItem("auth_token", token);
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
          setIsAuthenticated(true);
          return { success: true, data: response.data.data };
        }

        throw new Error("Invalid response from server");
      } catch (err) {
        const message = err.response?.data?.message || "Login failed";
        setError(message);
        setIsAuthenticated(false);
        return { success: false, message };
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await api.post("/v1/auth/logout");
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user");
      setUser(null);
      setIsAuthenticated(false);
      setIsLoading(false);
    }
  }, []);

  const verifyPin = useCallback(async (pin) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post("/v1/auth/verify-pin", { pin });

      if (response.data?.verified) {
        return { success: true };
      }

      setError(response.data?.message || "PIN verification failed");
      return { success: false };
    } catch (err) {
      const message = err.response?.data?.message || "PIN verification failed";
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    logout,
    verifyPin,
    checkAuth,
  };
};
