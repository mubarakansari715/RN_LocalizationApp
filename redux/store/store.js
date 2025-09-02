import { configureStore } from "@reduxjs/toolkit";
import languageReducer from "./language/AppLanguageSlice";

export const store = configureStore({
  reducer: {
    language: languageReducer,
  },
});
