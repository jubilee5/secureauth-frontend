// src/context/authContext.ts
import { createContext } from "react";

export type User = { id: string; name: string; email: string } | null;

export interface AuthContextType {
  user: User;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

// Only create and export the context and types here — no React components.
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
