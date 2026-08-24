import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const C = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((r) => setUser(r.data.user))
      .catch(() => localStorage.removeItem("verix_token"))
      .finally(() => setLoading(false));
  }, []);

  const login = async (data) => {
    const r = await api.post("/auth/login", data);

    localStorage.setItem("verix_token", r.data.token);
    setUser(r.data.user);
  };

  const signup = async (data) => {
    const r = await api.post("/auth/signup", data);

    localStorage.setItem("verix_token", r.data.token);
    setUser(r.data.user);
  };

  const logout = () => {
    localStorage.removeItem("verix_token");
    setUser(null);
  };

  return (
    <C.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </C.Provider>
  );
}

export const useAuth = () => useContext(C);