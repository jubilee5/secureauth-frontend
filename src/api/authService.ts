// src/api/authService.ts
import { api, setAuthToken } from "./apiClient";

export const registerUser = async (data: { name: string; email: string; password: string }) => {
  const res = await api.post("/api/users", data);
  return res.data;
};

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await api.post("/api/users/login", data);
  // backend returns: "TOKEN : <jwt>" or similar — normalize:
  const token = typeof res.data === "string" ? res.data.replace("TOKEN : ", "") : res.data?.token;
  if (token) {
    localStorage.setItem("token", token);
    setAuthToken(token);
  }
  return token;
};
export const logoutUser = () => {
  localStorage.removeItem("token");
  setAuthToken(null);
};