import { createContext, useState, useEffect } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const API = "https://unaustere-inorganically-ronin.ngrok-free.dev/api/auth";

  useEffect(() => {
    loadAuth();
  }, []);

  const loadAuth = async () => {
    const savedToken = await AsyncStorage.getItem("token");
    const savedUser = await AsyncStorage.getItem("user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  };

  const login = async (email, password) => {
  const res = await axios.post(`${API}/login`, { email, password });
  console.log("FULL LOGIN RESPONSE:", res.data);   // 👈 important
  setToken(res.data);
  setUser(res.data.user || { email, name: email.split("@")[0] });


    await AsyncStorage.setItem("token", res.data.token);
    await AsyncStorage.setItem("user", JSON.stringify(res.data.user));
  };

  const register = async (name, email, phone, password) => {
    await axios.post(`${API}/register`, { name, email, phone, password });
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
