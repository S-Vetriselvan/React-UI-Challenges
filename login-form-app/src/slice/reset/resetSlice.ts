import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { configs } from "../../config/configs";
interface ResetState {
  passwordResetStatus : "success" | "failed";
  resetMethod: "email" | "mobile" | null;
  authStatus: "idle" | "pending" | "success" | "failed";
  loading: boolean;
}

const initialState: ResetState = {
  passwordResetStatus:null,
  resetMethod: null,
  authStatus: "pending",
  loading: false,
};


export const verifyOtp = createAsyncThunk(
  "reset/verifyOtp",
  async (
    { otp, resetMethod }: { otp: string; resetMethod: "email" | "mobile" },
    { rejectWithValue }
  ) => {
    try {
      console.log("verifyOtp resetMethod --> ", resetMethod);

      if (resetMethod === "email") {
        try {
          const res = await axios.post("https://dummyapi.com/verify-email-otp", { otp });
          return res.data ?? configs?.authentication?.emailOTPVerificationStatus;
        } catch {
          return configs?.authentication?.emailOTPVerificationStatus;
        }
      }

      if (resetMethod === "mobile") {
        const timeoutMs = configs.authentication.mobileTimeoutMinutes * 60 * 1000;

        try {
          const res = await axios.post("https://dummyapi.com/verify-mobile-otp", { otp });

          await new Promise((resolve) => setTimeout(resolve, timeoutMs));

          return res.data ?? configs?.authentication?.mobileOTPVerificationStatus;
        } catch (error) {
          await new Promise((resolve) => setTimeout(resolve, timeoutMs));

          return configs?.authentication?.mobileOTPVerificationStatus;
        }
      }
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);


const resetSlice = createSlice({
  name: "reset",
  initialState,
  reducers: {
    setResetMethod: (state, action: PayloadAction<"email" | "mobile">) => {
      state.resetMethod = action.payload;
    },

    resetFlow: () => initialState,
  },

  extraReducers: (builder) => {
    builder
    .addCase(verifyOtp.pending, (state) => {
      state.loading = true;
      state.authStatus = "pending";
    })
    
    .addCase(verifyOtp.fulfilled, (state, action) => {
      state.loading = false;
      state.authStatus = action.payload; 
    })
    
    .addCase(verifyOtp.rejected, (state, action) => {
      state.loading = false;
      state.authStatus = action.payload ?? "failed"; 
    })

  },
});

export const {  setResetMethod, resetFlow } = resetSlice.actions;

export default resetSlice.reducer;