import type { UserInfo } from "../types/userTypes";
import { apiClient } from "./axiosInstance";

export type CommentInfo = {
  id: number;
  text: string;
  createdAt: Date;
  user: UserInfo;
};

export const addComment = async (
  id: number,
  text: string,
): Promise<CommentInfo> => {
  const res = await apiClient.post(`/api/exhibits/${id}/comments`, {
    text: text,
  });
  return res.data;
};

export const getComments = async (id: number): Promise<CommentInfo[]> => {
  const res = await apiClient.get(`api/exhibits/${id}/comments`);
  return res.data;
};

export const deleteComments = async (
  commentId: number,
): Promise<{ message: string; id: number }> => {
  const res = await apiClient.delete(
    `api/exhibits/{exhibitId}/comments/${commentId}`,
  );
  return res.data;
};
