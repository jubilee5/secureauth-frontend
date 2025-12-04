// src/context/AuthProvider.tsx

import React, { createContext, useEffect, useState } from "react";
import { mockApi } from "@/lib/api";

export type User = { id: number; name: string; email: string } | null;

export interface AuthContextType {
  user: User;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);

  // Rehydrate session
  useEffect(() => {
    const init = async () => {
      if (!token) return;

      setLoading(true);
      const res = await mockApi.me(token);
      if (res.status === 200) {
        if ("id" in res.body && "name" in res.body && "email" in res.body) {
          setUser(res.body);
        } else {
          console.error("Invalid user data received:", res.body);
        }
      } else {
        localStorage.removeItem("token");
        setToken(null);
      }
      setLoading(false);
    };

    init();
  }, [token]);

  const login = async (email: string, password: string) => {
    setLoading(true);

    const res = await mockApi.login({ email, password });

    if (res.status !== 200) {
      setLoading(false);
      if ("message" in res.body) {
        if ("message" in res.body) {
          throw new Error(res.body.message);
        } else {
          throw new Error("An unknown error occurred.");
        }
      } else {
        throw new Error("An unknown error occurred.");
      }
    }

    if ("token" in res.body && "user" in res.body) {
      localStorage.setItem("token", res.body.token);
      setToken(res.body.token);
      setUser(res.body.user);
    } else {
      throw new Error("Invalid response structure: token or user is missing.");
    }
    setUser(res.body.user);
    setLoading(false);
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);

    const res = await mockApi.register({ name, email, password });
    if (res.status !== 201) {
      setLoading(false);
      throw new Error(res.body.message);
    }

    // auto-login after register
    await login(email, password);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
