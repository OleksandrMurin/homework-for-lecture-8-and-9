import type { UserAuthData } from "../types/userTypes";
import { apiClient } from "./axiosInstance";

export type ResponseType = {
  access_token: string;
  refresh_token: string;
  userId: number;
  userName: string;
};

export async function registerUser(data: UserAuthData): Promise<ResponseType> {
  const res = await apiClient.post("users/register", data);
  return res.data;
}

export async function loginUser(data: UserAuthData): Promise<ResponseType> {
  const res = await apiClient.post("api/auth/login", data);
  return res.data;
}
