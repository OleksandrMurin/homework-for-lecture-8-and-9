import { Box, Pagination, Stack } from "@mui/material";
import { type FC, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
};

export const PaginatedList: FC<Props> = ({
  children,
  page,
  lastPage,
  onPageChange,
}) => {
  return (
    <Stack spacing={3} sx={{ width: "35rem", alignItems: "stretch" }}>
      <Stack spacing={3}>{children}</Stack>

      {lastPage > 1 && (
        <Box
          sx={{
            position: "sticky",
            bottom: 0,
            py: 1.5,
            display: "flex",
            justifyContent: "center",
            bgcolor: "background.default",
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Pagination
            page={page}
            count={lastPage}
            onChange={(_, v) => onPageChange(v)}
            color="primary"
            shape="rounded"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Stack>
  );
};
