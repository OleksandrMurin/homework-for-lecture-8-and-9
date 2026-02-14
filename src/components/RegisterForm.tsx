import { Form, Formik } from "formik";
import type { FC } from "react";

import {
  Alert,
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useAppDispatch } from "../hooks/reduxHooks";
import { registerThunk } from "../store/slices/userSlice";
const SignupSchema = Yup.object().shape({
  username: Yup.string()
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  password: Yup.string()
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
});

export const RegisterForm: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{ width: "100%", maxWidth: 420, p: 4, borderRadius: 3 }}
      >
        <Stack spacing={2}>
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                position: "relative",
                py: 2,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  bottom: 10,
                  width: "50%",
                  height: 2,
                  borderRadius: 999,
                  backgroundColor: "currentColor",
                },
              }}
            >
              Register
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your credentials to continue
            </Typography>
          </Box>

          <Formik
            initialValues={{ username: "", password: "" }}
            validationSchema={SignupSchema}
            onSubmit={async (values, helpers) => {
              const action = await dispatch(registerThunk(values));
              if (registerThunk.fulfilled.match(action)) {
                navigate("/home");
              } else {
                const msg = action.payload ?? "Registration failed";
                helpers.setStatus(String(msg));
              }
            }}
          >
            {({
              values,
              handleChange,
              handleBlur,
              errors,
              touched,
              isSubmitting,
              status,
            }) => (
              <Form>
                <Stack spacing={2}>
                  {status ? <Alert severity="error">{status}</Alert> : null}
                  <TextField
                    name="username"
                    label="Username"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="username"
                    fullWidth
                    error={Boolean(touched.username && errors.username)}
                    helperText={
                      touched.username && errors.username
                        ? errors.username
                        : " "
                    }
                  />

                  <TextField
                    name="password"
                    label="Password"
                    type="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="current-password"
                    fullWidth
                    error={Boolean(touched.password && errors.password)}
                    helperText={
                      touched.password && errors.password
                        ? errors.password
                        : " "
                    }
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    disabled={isSubmitting}
                    fullWidth
                  >
                    Register
                  </Button>

                  <Typography variant="body2" textAlign="center">
                    Already have an account?{" "}
                    <Link component={NavLink} to="/login" underline="hover">
                      Login
                    </Link>
                  </Typography>
                </Stack>
              </Form>
            )}
          </Formik>
        </Stack>
      </Paper>
    </Box>
  );
};
