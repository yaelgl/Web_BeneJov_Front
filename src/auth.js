// src/auth.js
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user,  setUser]  = useState(null);
  const [loading, setLoading] = useState(true); // ← importante

  // Hidratar desde localStorage al montar
  useEffect(() => {
    const raw = localStorage.getItem("bj_auth");
    if (raw) {
      try {
        const { token: t, user: u } = JSON.parse(raw);
        if (t) setToken(t);
        if (u) setUser(u);
      } catch {}
    }
    setLoading(false);
  }, []);

  const login = (t, u) => {
    setToken(t);
    setUser(u);
    localStorage.setItem("bj_auth", JSON.stringify({ token: t, user: u }));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("bj_auth");
  };

  return (
    <AuthCtx.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}
