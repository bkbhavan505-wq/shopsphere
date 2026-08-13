import { createContext, useContext, useState } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("shopsphere_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await client.post("/auth/login", { email, password });
    persistAuth(data);
  };

  const register = async (fullName, email, password) => {
    const { data } = await client.post("/auth/register", { fullName, email, password });
    persistAuth(data);
  };

  const persistAuth = (data) => {
    localStorage.setItem("shopsphere_token", data.token);
    const userInfo = { fullName: data.fullName, email: data.email, role: data.role };
    localStorage.setItem("shopsphere_user", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const logout = () => {
    localStorage.removeItem("shopsphere_token");
    localStorage.removeItem("shopsphere_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
