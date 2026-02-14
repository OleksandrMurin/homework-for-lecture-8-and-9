import { Delete } from "@mui/icons-material";
import InsertCommentOutlinedIcon from "@mui/icons-material/InsertCommentOutlined";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useState, type FC } from "react";
import { type ExhibitType } from "../api/exhibitActions";
import { useAppSelector } from "../hooks/reduxHooks";
import { CommentSection } from "./CommentSection";

export const ExhibitCard: FC<{
  exhibit: ExhibitType;
  onDelete: () => void;
}> = ({
  exhibit: { id, imageUrl, description, user, commentCount, createdAt },
  onDelete,
  ...props
}) => {
  const userId = useAppSelector((state) => state.users.user?.id);
  const [isActive, setIsActive] = useState(false);
  const DefaultPostImage =
    "https://www.meme-arsenal.com/memes/3f8a7bfb021037f1187702e0cc9d1680.jpg";

  return (
    <Card {...props}>
      <CardMedia
        component="img"
        height="260"
        image={`https://playground.zenberry.one${imageUrl}`}
        alt={description}
        onError={(e) => {
          e.currentTarget.src = DefaultPostImage;
        }}
      />

      <CardContent>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle2">
            Posted by: <i>{user.username}</i>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(createdAt).toLocaleDateString()}
          </Typography>
        </Stack>
        <Divider />
        <Box
          sx={{
            p: 1,
            bgcolor: "action.hover",
            borderLeft: "4px solid",
            borderColor: "primary.main",
            borderRadius: 1,
          }}
        >
          <Typography
            variant="body1"
            sx={{
              textAlign: "left",
              overflowWrap: "anywhere",
            }}
          >
            {description}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: isActive ? 0 : 2 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          sx={{ width: "100%" }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2">Comments</Typography>
            <Chip label={commentCount} size="medium" />
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton
              size="small"
              aria-label="toggle comments"
              onClick={() => setIsActive((prev) => !prev)}
              sx={{
                bgcolor: isActive ? "action.selected" : "transparent",
                p: 1,
                borderRadius: isActive ? "8px 8px 0 0" : 2,
                "&:hover": {
                  bgcolor: isActive ? "action.selected" : "action.hover",
                },
                "&:focus": { outline: "none" },
                "&.Mui-focusVisible": {
                  outline: "2px solid",
                  outlineColor: "primary.main",
                  outlineOffset: 2,
                },
              }}
            >
              <InsertCommentOutlinedIcon />
            </IconButton>
            {userId === user.id && (
              <IconButton
                size="small"
                color="error"
                aria-label="delete post"
                onClick={onDelete}
              >
                <Delete />
              </IconButton>
            )}
          </Stack>
        </Stack>
      </CardActions>
      {isActive && (
        <Box
          sx={{
            bgcolor: "action.selected",
            borderRadius: "0 0 8px 8px",
            px: 2,
            py: 1.5,
          }}
        >
          <CommentSection postId={id} />
        </Box>
      )}
    </Card>
  );
};
