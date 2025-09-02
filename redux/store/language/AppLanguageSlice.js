import { createSlice } from "@reduxjs/toolkit";
import { AppName } from "../../../constants/Constant";

const AppLanguageSlice = createSlice({
  name: "language",
  initialState: {
    selectedLanguage: "en",
    isRTL: false,
  },
  reducers: {
    setGlobalLanguage: (state, action) => {
      const lang = action.payload;
      state.selectedLanguage = lang;
      // Set RTL for Arabic
      state.isRTL = lang === "ar";
    },
  },
});

export const { setGlobalLanguage } = AppLanguageSlice.actions;
export default AppLanguageSlice.reducer;
