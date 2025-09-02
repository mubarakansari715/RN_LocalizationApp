import en from "./locales/en.json";
import hi from "./locales/hi.json";
import ar from "./locales/ar.json";
import i18next from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  ar: { translation: ar },
};

i18next.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: "v3", // for React Native
});

export default i18next;
