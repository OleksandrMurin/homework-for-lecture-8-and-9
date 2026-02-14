import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { loginUser, registerUser } from "../../api/userActions";
import { type UserAuthData } from "../../types/userTypes";

type TokensType = { access: string; refresh: string };
type UserDataType = { id: number; username: string };

interface UserState {
  tokens: TokensType | null;
  user: UserDataType | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "failed";
}

function setInitialState(): UserState {
  const access = localStorage.getItem("accessToken");
  const refresh = localStorage.getItem("refreshToken");
  const userData = localStorage.getItem("user");
  if (!access || !refresh || !userData) {
    return { tokens: null, user: null, isAuthenticated: false, status: "idle" };
  }

  const parsed = JSON.parse(userData) as UserDataType;

  return {
    tokens: { access, refresh },
    user: parsed,
    isAuthenticated: true,
    status: "idle",
  };
}

export const userSlice = createSlice({
  name: "user",
  initialState: setInitialState(),
  reducers: {
    logout: (state) => {
      state.tokens = null;
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerThunk.pending, (state) => {
        state.status = "loading";
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        const { access_token, refresh_token, userId, userName } =
          action.payload;
        console.log(action.payload);
        console.log({ access_token, refresh_token, userId, userName });
        state.tokens = { access: access_token, refresh: refresh_token };
        state.user = { id: userId, username: userName };
        state.isAuthenticated = true;
        state.status = "idle";
        localStorage.setItem("accessToken", access_token);
        localStorage.setItem("refreshToken", refresh_token);
        localStorage.setItem(
          "user",
          JSON.stringify({ id: userId, username: userName }),
        );
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = "failed";
        console.log(action.payload);
      })
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        const { access_token, refresh_token, userId, userName } =
          action.payload;
        console.log(action.payload);
        console.log({ access_token, refresh_token, userId, userName });
        state.tokens = { access: access_token, refresh: refresh_token };
        state.user = { id: userId, username: userName };
        state.isAuthenticated = true;
        state.status = "idle";
        localStorage.setItem("accessToken", access_token);
        localStorage.setItem("refreshToken", refresh_token);
        localStorage.setItem(
          "user",
          JSON.stringify({ id: userId, username: userName }),
        );
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "failed";
        console.log(action.payload);
      });
  },
});

export const registerThunk = createAsyncThunk(
  "user/register",
  async (requestData: UserAuthData, thunkApi) => {
    try {
      const data = await registerUser(requestData);
      return data;
    } catch (err: unknown) {
      let message = "Registration failed";

      if (err instanceof AxiosError) {
        message = err.response?.data?.message ?? message;
      }

      return thunkApi.rejectWithValue(message);
    }
  },
);

export const loginThunk = createAsyncThunk(
  "user/login",
  async (requestData: UserAuthData, thunkApi) => {
    try {
      const data = await loginUser(requestData);
      return data;
    } catch (err: unknown) {
      let message = "Login failed";

      if (err instanceof AxiosError) {
        message = err.response?.data?.message ?? message;
      }

      return thunkApi.rejectWithValue(message);
    }
  },
);

export const { logout } = userSlice.actions;
export default userSlice.reducer;
