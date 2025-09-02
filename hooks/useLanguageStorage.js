import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setGlobelLanguage } from "../redux/store/language/AppLanguageSlice";

export const useLanguageStorage = () => {
  const dispatch = useDispatch();
  const { selectedLanguage, isRTL } = useSelector((state) => state.language);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load saved language when app starts
  useEffect(() => {
    loadSavedLanguage();
  }, []);

  const loadSavedLanguage = async () => {
    try {
      setIsLoading(true);
      const saveLanguage = await AsyncStorage.getItem("selectedLanguage");
      const lang = saveLanguage | "en";
      dispatch(setGlobelLanguage(lang));
    } catch (error) {
      setError("Failed to load ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveLanguage = async (language) => {
    try {
      await AsyncStorage.setItem("selectedLanguage", language);
      dispatch(setGlobelLanguage(language));
      return true;
    } catch (error) {
      setError("Failed to save language");
      return false;
    }
  };

  return {
    selectedLanguage,
    isRTL,
    isLoading,
    error,
    saveLanguage,
    clearError: () => setError(null),
  };
};
