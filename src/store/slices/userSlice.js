import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { usersAPI } from "../../services/api";

const storedUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  user: storedUser || null,
  isAuth: !!storedUser,
  error: null,
  loading: false,
};

// Async thunks
export const loginUser = createAsyncThunk(
  "user/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await usersAPI.login(credentials);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return user;
    } catch (error) {
      return rejectWithValue(error.message || "Неверный email или пароль");
    }
  }
);

export const registerUser = createAsyncThunk(
  "user/register",
  async (userData, { rejectWithValue }) => {
    try {
      const user = await usersAPI.register(userData);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return user;
    } catch (error) {
      return rejectWithValue(error.message || "Ошибка при регистрации");
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuth = false;
      state.error = null;
      localStorage.removeItem("currentUser");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuth = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuth = false;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuth = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuth = false;
      });
  },
});

export const { logout, clearError } = userSlice.actions;
export default userSlice.reducer;
