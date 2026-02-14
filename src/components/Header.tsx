import { AppBar, Box, Button, Stack, Toolbar } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { logout } from "../store/slices/userSlice";

//TODO create Mui theme do avoid huge blocks of sx

export const Header = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(
    (state) => state.users.isAuthenticated,
  );
  const handleLogout = () => {
    dispatch(logout());
  };
  return (
    <AppBar position="fixed">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {isAuthenticated && (
          <Stack direction="row" spacing={2}>
            <Button
              component={NavLink}
              to="/"
              color="inherit"
              sx={{
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  bottom: 0,
                  width: "50%",
                  height: 2,
                  borderRadius: 999,
                  backgroundColor: "currentColor",
                  opacity: 0,
                  transition: "opacity 150ms",
                },
                "&.active::after": {
                  opacity: 1,
                },
              }}
            >
              All posts
            </Button>
            <Button
              component={NavLink}
              to="/home"
              color="inherit"
              sx={{
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  bottom: 0,
                  width: "50%",
                  height: 2,
                  borderRadius: 999,
                  backgroundColor: "currentColor",
                  opacity: 0,
                  transition: "opacity 150ms",
                },
                "&.active::after": {
                  opacity: 1,
                },
              }}
            >
              My posts
            </Button>
            <Button
              component={Link}
              to="/new-post"
              color="inherit"
              variant="outlined"
              sx={{
                color: "primary.contrastText",
                borderColor: "primary.contrastText",
                transition:
                  "background-color 150ms, color 150ms, border-color 150ms",
                "&:hover": {
                  backgroundColor: "primary.contrastText",
                  color: "primary.main",
                  borderColor: "primary.contrastText",
                },
              }}
            >
              + Add post
            </Button>
          </Stack>
        )}

        <Box sx={{ ml: "auto" }}>
          {!isAuthenticated && (
            <Stack direction="row" spacing={2}>
              <Button component={Link} to="/login" color="inherit">
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                color="inherit"
                variant="outlined"
              >
                Register
              </Button>
            </Stack>
          )}

          {isAuthenticated && (
            <Button
              color="inherit"
              onClick={handleLogout}
              variant="outlined"
              sx={{
                color: "primary.contrastText",
                borderColor: "primary.contrastText",
                borderRadius: 15,
                transition:
                  "background-color 150ms, color 150ms, border-color 150ms",
                "&:hover": {
                  backgroundColor: "primary.contrastText",
                  color: "primary.main",
                  borderColor: "primary.contrastText",
                },
              }}
            >
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
