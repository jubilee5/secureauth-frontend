// src/hooks/useAuth.ts
import { useContext } from "react";
// -- point to the file that actually exports AuthContext --
import { AuthContext } from "@/context/AuthProvider";
import type { AuthContextType } from "@/context/AuthProvider";

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
