import { post } from "../api/api";
import type { LoginCredentials, LoginResponse } from "../types/user";

export const loginUser = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  return await post<LoginResponse>("/auth/login", credentials);
};