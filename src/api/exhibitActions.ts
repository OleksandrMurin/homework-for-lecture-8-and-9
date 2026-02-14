import type { UserInfo } from "../types/userTypes";
import { apiClient } from "./axiosInstance";

export type GetAllExhibitsProps = {
  page: number;
  limit?: number;
};

export type ExhibitType = {
  id: number;
  imageUrl: string;
  description: string;
  user: UserInfo;
  commentCount: number;
  createdAt: string;
};

export type GetExhibitsResponse = {
  data: ExhibitType[];
  total: number;
  page: string;
  lastPage: number;
};

export async function getAllExhibits({
  page,
  limit = 10,
}: GetAllExhibitsProps): Promise<GetExhibitsResponse> {
  const res = await apiClient.get(`api/exhibits?page=${page}&limit=${limit}`);
  return res.data;
}

export async function getExhibitById(id: number): Promise<ExhibitType> {
  const res = await apiClient.get(`api/exhibits/post/${id}`);
  return res.data;
}

export async function getExhibitsOfUser({
  page,
  limit = 5,
}: GetAllExhibitsProps): Promise<GetExhibitsResponse> {
  const res = await apiClient.get(
    `api/exhibits/my-posts?page=${page}&limit=${limit}`,
  );
  return res.data;
}

export async function deleteExhibitById(id: number) {
  const res = await apiClient.delete(`api/exhibits/${id}`);
  return res.status == 200;
}

export async function createExhibit(image: File, description: string) {
  const form = new FormData();
  form.append("image", image);
  form.append("description", description);

  const res = await apiClient.post("/api/exhibits", form);
  return res.data;
}
