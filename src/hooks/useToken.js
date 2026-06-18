import { useState, useCallback, useEffect } from "react";

export const useToken = () => {
  const [token, setToken] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  const getToken = useCallback(() => {
    return localStorage.getItem("auth_token");
  }, []);

  const setTokenData = useCallback((newToken) => {
    if (newToken) {
      localStorage.setItem("auth_token", newToken);
      setToken(newToken);
      setIsExpired(false);
    }
  }, []);

  const clearToken = useCallback(() => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    setToken(null);
    setIsExpired(false);
  }, []);

  const isTokenValid = useCallback(() => {
    const currentToken = getToken();
    return !!currentToken;
  }, [getToken]);

  const markAsExpired = useCallback(() => {
    clearToken();
    setIsExpired(true);
  }, [clearToken]);

  useEffect(() => {
    const currentToken = getToken();
    setToken(currentToken);
  }, [getToken]);

  return {
    token,
    getToken,
    setToken: setTokenData,
    clearToken,
    isTokenValid,
    isExpired,
    markAsExpired,
  };
};
