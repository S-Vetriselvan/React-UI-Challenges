import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { configs } from "../../config/configs";
import axios from "axios";

interface PasswordState {
  password: string;
  passwordResetStatus: string | null;
  loading: boolean;
}

const initialState: PasswordState = {
  password: "login",
  passwordResetStatus: null,
  loading: false,
};

export const resetPassword = createAsyncThunk(
  "password/resetPassword",
  async (password: string, { rejectWithValue }) => {
    try {
      if (password.length === 0) {
        return configs.authentication.passwordResetStatus;
      }

      // await axios.post("https://dummyapi.com/reset-password", { password }); mock

      return configs.authentication.passwordResetStatus;
    } catch (error) {
      return rejectWithValue(configs.authentication.passwordResetStatus);
    }
  }
);

const passwordSlice = createSlice({
  name: "password",
  initialState,
  reducers: {
    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
    resetPasswordFlow:(state) => {
      state.passwordResetStatus =null;
      state.loading = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
          state.password = action.meta.arg;
          state.passwordResetStatus = action?.payload;
          state.loading = false;
        })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.passwordResetStatus = action?.payload;
      });
  },
});

export const { setPassword,resetPasswordFlow } = passwordSlice.actions;
export default passwordSlice.reducer;