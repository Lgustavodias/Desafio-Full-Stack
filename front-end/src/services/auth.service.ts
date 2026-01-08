import api from "@/lib/api";
import { AuthResponse } from "@/types";

export const authService = {
  async signUp(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/signUp", {
      email,
      password,
    });
    return response.data;
  },

  async signIn(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/signIn", {
      email,
      password,
    });
    return response.data;
  },

  saveAuth(token: string, userId: string) {
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
  },

  clearAuth() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
  },

  getToken(): string | null {
    return localStorage.getItem("token");
  },

  getUserId(): string | null {
    return localStorage.getItem("userId");
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
