import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { setGlobalLanguage } from "../redux/store/language/AppLanguageSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useLocalization = () => {
  const { t, i18n: i18nInstance } = useTranslation();
  const dispatch = useDispatch();
  const { selectedLanguage, isRTL } = useSelector((state) => state.language);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load saved language when hook mounts
  useEffect(() => {
    loadSavedLanguage();
  }, []);

  // Update i18n when language changes
  useEffect(() => {
    if (selectedLanguage) {
      i18nInstance.changeLanguage(selectedLanguage);
    }
  }, [selectedLanguage, i18nInstance]);

  const loadSavedLanguage = async () => {
    try {
      setIsLoading(true);
      const savedLanguage = await AsyncStorage.getItem("selectedLanguage");
      if (savedLanguage) {
        dispatch(setGlobalLanguage(savedLanguage));
      }
    } catch (err) {
      setError("Failed to load language");
      console.error("Error loading language:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const saveLanguage = async (language) => {
    try {
      setIsLoading(true);
      await AsyncStorage.setItem("selectedLanguage", language);
      dispatch(setGlobalLanguage(language));
      return true;
    } catch (err) {
      setError("Failed to save language");
      console.error("Error saving language:", err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const changeLanguage = async (language) => {
    const success = await saveLanguage(language);
    if (!success) {
      console.error("Failed to change language");
    }
  };

  const getCurrentLanguage = () => selectedLanguage;
  const isRTLMode = () => isRTL;

  return {
    t,
    changeLanguage,
    getCurrentLanguage,
    isRTLMode,
    currentLanguage: selectedLanguage,
    isLoading,
    error,
    clearError: () => setError(null),
  };
};
