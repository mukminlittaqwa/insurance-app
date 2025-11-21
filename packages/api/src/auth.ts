import api from ".";
import type { User } from "./types";

export interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

export interface LoginPayload {
  username: string;
  password: string;
}

export const login = (payload: LoginPayload) =>
  api.post<LoginResponse>("/login", payload);

export const logout = () => {
  localStorage.removeItem("auth_token");
  localStorage.removeItem("user_data");
};
