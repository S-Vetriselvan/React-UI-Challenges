import { configureStore } from "@reduxjs/toolkit";
import resetReducer from "../slice/reset/resetSlice";
import passwordReducer from "../slice/password/passwordSlice";

export const store = configureStore({
  reducer: {
    reset: resetReducer,
    password:passwordReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;