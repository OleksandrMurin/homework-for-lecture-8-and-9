import { Stack } from "@mui/material";
import { useEffect, useState, type FC } from "react";
import {
  addComment,
  deleteComments,
  getComments,
  type CommentInfo,
} from "../api/commentActions";
import { useAppSelector } from "../hooks/reduxHooks";
import { AddCommentForm } from "./AddCommentForm";
import { CommentsList } from "./CommentsList";

type Props = { postId: number };

export const CommentSection: FC<Props> = ({ postId }) => {
  const [comments, setComments] = useState<CommentInfo[]>([]);
  const isAuthenticated = useAppSelector(
    (state) => state.users.isAuthenticated,
  );
  useEffect(() => {
    (async () => {
      try {
        const res = await getComments(postId);
        setComments(res);
      } catch (e) {
        console.log(`Error: ${e} in CommentSection`);
      }
    })();
  }, [postId]);
  async function onAddComment(text: string) {
    const res = await addComment(postId, text);
    setComments((p) => [res, ...p]);
  }
  async function onDelete(id: number) {
    await deleteComments(id);
    setComments((prev) => prev.filter((c) => c.id != id));
  }
  return (
    <Stack spacing={2}>
      {isAuthenticated && <AddCommentForm onAddComment={onAddComment} />}
      <CommentsList comments={comments} onDelete={onDelete} />
    </Stack>
  );
};
