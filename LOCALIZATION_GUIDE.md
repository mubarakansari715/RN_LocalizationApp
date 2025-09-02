# React Native Localization Guide

## Overview

This guide will help you implement a complete localization system in your React Native app using Redux for state management and a simple translation system.

## What You'll Learn

- How to set up localization in React Native
- How to manage multiple languages with Redux
- How to create translation files
- How to implement language switching
- How to handle RTL (Right-to-Left) languages like Arabic

## Prerequisites

- React Native project (you already have this)
- Redux setup (already configured)
- Basic understanding of React hooks and Redux

## Step 1: Install Required Dependencies

```bash
npm install i18next react-i18next
```

## Step 2: Create Translation Files

### Create a `locales` folder in your project root:

```
locales/
├── en.json
├── hi.json
└── ar.json
```

### English (en.json)

```json
{
  "language": {
    "select": "Select your language",
    "selected": "Selected: {{language}}",
    "noSelection": "No language selected",
    "cancel": "Cancel"
  },
  "education": {
    "title": "Education",
    "description": "Education is the key to personal growth and social progress. It empowers individuals with knowledge, skills, and confidence to face life's challenges. A well-educated society can solve problems, create opportunities, and build a better future for all."
  },
  "common": {
    "english": "English",
    "hindi": "Hindi",
    "arabic": "Arabic"
  }
}
```

### Hindi (hi.json)

```json
{
  "language": {
    "select": "अपनी भाषा चुनें",
    "selected": "चयनित: {{language}}",
    "noSelection": "कोई भाषा नहीं चुनी गई",
    "cancel": "रद्द करें"
  },
  "education": {
    "title": "शिक्षा",
    "description": "शिक्षा व्यक्तिगत विकास और सामाजिक प्रगति की कुंजी है। यह व्यक्तियों को ज्ञान, कौशल और आत्मविश्वास प्रदान करती है ताकि वे जीवन की चुनौतियों का सामना कर सकें। एक सुशिक्षित समाज समस्याओं का समाधान कर सकता है, अवसर पैदा कर सकता है और सभी के लिए बेहतर भविष्य का निर्माण कर सकता है।"
  },
  "common": {
    "english": "अंग्रेज़ी",
    "hindi": "हिन्दी",
    "arabic": "अरबी"
  }
}
```

### Arabic (ar.json)

```json
{
  "language": {
    "select": "اختر لغتك",
    "selected": "المحدد: {{language}}",
    "noSelection": "لم يتم اختيار لغة",
    "cancel": "إلغاء"
  },
  "education": {
    "title": "التعليم",
    "description": "التعليم هو مفتاح النمو الشخصي والتقدم الاجتماعي. فهو يزوّد الأفراد بالمعرفة والمهارات والثقة لمواجهة تحديات الحياة. والمجتمع المتعلم قادر على حل المشكلات وخلق الفرص وبناء مستقبل أفضل للجميع."
  },
  "common": {
    "english": "الإنجليزية",
    "hindi": "الهندية",
    "arabic": "العربية"
  }
}
```

## Step 3: Create i18n Configuration

### Create `i18n.js` in your project root:

```javascript
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translation files
import en from "./locales/en.json";
import hi from "./locales/hi.json";
import ar from "./locales/ar.json";

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  ar: { translation: ar },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: "v3", // for React Native
});

export default i18n;
```

## Step 4: Update Your Redux Store

### Update `AppLanguageSlice.js`:

```javascript
import { createSlice } from "@reduxjs/toolkit";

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
```

## Step 5: Create a Localization Hook

### Create `hooks/useLocalization.js`:

```javascript
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { setGlobalLanguage } from "../redux/store/language/AppLanguageSlice";
import i18n from "../i18n";

export const useLocalization = () => {
  const { t, i18n: i18nInstance } = useTranslation();
  const dispatch = useDispatch();
  const { selectedLanguage, isRTL } = useSelector((state) => state.language);

  const changeLanguage = (language) => {
    i18nInstance.changeLanguage(language);
    dispatch(setGlobalLanguage(language));
  };

  const getCurrentLanguage = () => selectedLanguage;
  const isRTLMode = () => isRTL;

  return {
    t,
    changeLanguage,
    getCurrentLanguage,
    isRTLMode,
    currentLanguage: selectedLanguage,
  };
};
```

## Step 6: Update Your LanguageScreen

### Update `LanguageScreen.js`:

```javascript
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Modal, Pressable } from "react-native";
import { useLocalization } from "./hooks/useLocalization";

export default function LanguageScreen() {
  const [visible, setVisible] = useState(false);
  const { t, changeLanguage, currentLanguage } = useLocalization();

  const selectLanguage = (lang) => {
    changeLanguage(lang);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {currentLanguage
          ? t("language.selected", { language: t(`common.${currentLanguage}`) })
          : t("language.noSelection")}
      </Text>

      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>{t("language.select")}</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.title}>{t("language.select")}</Text>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "en" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("en")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "en" && styles.selectedText,
                ]}
              >
                {t("common.english")}
              </Text>
              {currentLanguage === "en" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "hi" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("hi")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "hi" && styles.selectedText,
                ]}
              >
                {t("common.hindi")}
              </Text>
              {currentLanguage === "hi" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "ar" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("ar")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "ar" && styles.selectedText,
                ]}
              >
                {t("common.arabic")}
              </Text>
              {currentLanguage === "ar" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable style={styles.cancel} onPress={() => setVisible(false)}>
              <Text style={styles.cancelText}>{t("language.cancel")}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ... existing styles remain the same
```

## Step 7: Create an Education Content Component

### Create `components/EducationContent.js`:

```javascript
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useLocalization } from "../hooks/useLocalization";

export default function EducationContent() {
  const { t, isRTLMode } = useLocalization();

  return (
    <View style={[styles.container, isRTLMode() && styles.rtlContainer]}>
      <Text style={[styles.title, isRTLMode() && styles.rtlText]}>
        {t("education.title")}
      </Text>
      <Text style={[styles.description, isRTLMode() && styles.rtlText]}>
        {t("education.description")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f8f9fa",
    margin: 16,
    borderRadius: 12,
  },
  rtlContainer: {
    alignItems: "flex-end",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#2c3e50",
  },
  rtlText: {
    textAlign: "right",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#34495e",
    textAlign: "justify",
  },
});
```

## Step 8: Update Your App.js

### Update `App.js`:

```javascript
import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import "./i18n"; // Import i18n configuration
import LanguageScreen from "./LanguageScreen";
import EducationContent from "./components/EducationContent";

export default function App() {
  return (
    <Provider store={store}>
      <LanguageScreen />
      <EducationContent />
    </Provider>
  );
}
```

## Step 9: Handle RTL Languages

### For Arabic support, add this to your `app.json`:

```json
{
  "expo": {
    "name": "LocalizationWithRedux",
    "slug": "localizationwithredux",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

## Step 10: Testing Your Localization

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start your app:**

   ```bash
   npm start
   ```

3. **Test language switching:**
   - Select different languages
   - Verify text changes
   - Check RTL support for Arabic

## Key Features of This Implementation

✅ **Simple and Clean**: Easy to understand and maintain
✅ **Redux Integration**: Uses your existing Redux setup
✅ **Multiple Languages**: Supports English, Hindi, and Arabic
✅ **RTL Support**: Automatically handles Arabic text direction
✅ **Type Safety**: Uses proper translation keys
✅ **Scalable**: Easy to add more languages and content

## Adding New Languages

1. Create a new JSON file in the `locales` folder
2. Add the language to the resources in `i18n.js`
3. Update your language selection UI
4. Add RTL support if needed

## Best Practices

1. **Use Translation Keys**: Always use descriptive keys like `education.title`
2. **Keep Translations Simple**: Avoid complex nested structures
3. **Test RTL**: Always test with RTL languages
4. **Fallback Language**: Always provide a fallback language
5. **Consistent Naming**: Use consistent naming conventions for keys

## Troubleshooting

- **Text not changing**: Check if i18n is properly imported in App.js
- **RTL not working**: Verify the language code matches exactly
- **Translation missing**: Check if the key exists in all language files

This implementation provides a solid foundation for localization in your React Native app while keeping the code simple and maintainable!

## Step 11: Persist Language Selection with AsyncStorage (RECOMMENDED APPROACH)

### 🚀 Quick Start: Add AsyncStorage to Your App in 5 Minutes

**Want to add AsyncStorage quickly? Follow these simple steps:**

1. **Install AsyncStorage:**

   ```bash
   npm install @react-native-async-storage/async-storage
   ```

2. **Create the storage hook** (copy the code below)
3. **Update your existing hooks** (copy the code below)
4. **Test it** - change language and restart app

**That's it! Your app will now remember language preferences.**

---

### Why Use AsyncStorage?

When users close and reopen your app, their language preference should be remembered. AsyncStorage allows you to save the selected language locally on the device.

### Which Approach is Best?

**🏆 RECOMMENDATION: Simple AsyncStorage Approach**

This is the BEST choice because it's:

- ✅ **Easiest to implement**
- ✅ **Easiest to understand and maintain**
- ✅ **Perfect for your app size**
- ✅ **Still professional and production-ready**

### Install AsyncStorage

```bash
npm install @react-native-async-storage/async-storage
```

### 📁 Files You Need to Update/Create

| File                                       | Action         | What to do            |
| ------------------------------------------ | -------------- | --------------------- |
| `hooks/useLanguageStorage.js`              | **CREATE NEW** | Copy the code below   |
| `hooks/useLocalization.js`                 | **UPDATE**     | Replace with new code |
| `App.js`                                   | **UPDATE**     | Add loading states    |
| `components/LanguageScreen.js`             | **UPDATE**     | Add loading states    |
| `redux/store/language/AppLanguageSlice.js` | **KEEP AS IS** | No changes needed     |

**Total time: 5-10 minutes** ⏱️

---

### Step 1: Keep Your Redux Slice Simple

#### Update `redux/store/language/AppLanguageSlice.js`:

```javascript
import { createSlice } from "@reduxjs/toolkit";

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
      state.isRTL = lang === "ar";
    },
  },
});

export const { setGlobalLanguage } = AppLanguageSlice.actions;
export default AppLanguageSlice.reducer;
```

### Step 2: Create Simple Language Storage Hook

#### Create `hooks/useLanguageStorage.js`:

```javascript
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalLanguage } from "../redux/store/language/AppLanguageSlice";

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
      const savedLanguage = await AsyncStorage.getItem("selectedLanguage");
      const language = savedLanguage || "en";
      dispatch(setGlobalLanguage(language));
    } catch (err) {
      setError("Failed to load language");
    } finally {
      setIsLoading(false);
    }
  };

  const saveLanguage = async (language) => {
    try {
      await AsyncStorage.setItem("selectedLanguage", language);
      dispatch(setGlobalLanguage(language));
      return true;
    } catch (err) {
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
```

### Step 3: Update Your Localization Hook

#### Update `hooks/useLocalization.js`:

```javascript
import { useTranslation } from "react-i18next";
import { useLanguageStorage } from "./useLanguageStorage";
import { useEffect } from "react";

export const useLocalization = () => {
  const { t, i18n: i18nInstance } = useTranslation();
  const { selectedLanguage, isRTL, isLoading, error, saveLanguage } =
    useLanguageStorage();

  // Update i18n when language changes
  useEffect(() => {
    if (selectedLanguage) {
      i18nInstance.changeLanguage(selectedLanguage);
    }
  }, [selectedLanguage, i18nInstance]);

  const changeLanguage = async (language) => {
    const success = await saveLanguage(language);
    if (!success) {
      // Maybe show a toast message here
      console.error("Failed to change language");
    }
  };

  return {
    t,
    changeLanguage,
    getCurrentLanguage: () => selectedLanguage,
    isRTLMode: () => isRTL,
    currentLanguage: selectedLanguage,
    isLoading,
    error,
  };
};
```

### Step 4: Update Your App.js to Handle Loading

#### Update `App.js`:

```javascript
import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import "./i18n"; // Import i18n configuration
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import LanguageScreen from "./components/LanguageScreen";
import EducationContent from "./components/EducationContent";
import { useLanguageStorage } from "./hooks/useLanguageStorage";

function AppContent() {
  const { isLoading, error } = useLanguageStorage();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading your preferences...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.errorSubtext}>Please restart the app</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LanguageScreen />
      <EducationContent />
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6c757d",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8d7da",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#721c24",
    textAlign: "center",
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: "#721c24",
    textAlign: "center",
  },
});
```

### Step 5: Update Your LanguageScreen

#### Update `components/LanguageScreen.js`:

```javascript
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useLocalization } from "../hooks/useLocalization";

export default function LanguageScreen() {
  const [visible, setVisible] = useState(false);
  const { t, changeLanguage, currentLanguage, isLoading } = useLocalization();

  const selectLanguage = async (lang) => {
    try {
      await changeLanguage(lang);
      setVisible(false);
    } catch (error) {
      console.error("Failed to change language:", error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading language preferences...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {currentLanguage
          ? t("language.selected", { language: t(`common.${currentLanguage}`) })
          : t("language.noSelection")}
      </Text>

      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>{t("language.select")}</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.title}>{t("language.select")}</Text>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "en" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("en")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "en" && styles.selectedText,
                ]}
              >
                {t("common.english")}
              </Text>
              {currentLanguage === "en" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "hi" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("hi")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "hi" && styles.selectedText,
                ]}
              >
                {t("common.hindi")}
              </Text>
              {currentLanguage === "hi" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "ar" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("ar")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "ar" && styles.selectedText,
                ]}
              >
                {t("common.arabic")}
              </Text>
              {currentLanguage === "ar" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable style={styles.cancel} onPress={() => setVisible(false)}>
              <Text style={styles.cancelText}>{t("language.cancel")}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // ... existing styles ...
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6c757d",
  },
});
```

## Alternative: Complex Redux Toolkit Approach (Advanced)

If you prefer the more advanced Redux Toolkit approach with `extraReducers` and `createAsyncThunk`, you can use the implementation from the previous section. However, for most apps, the simple approach above is sufficient and easier to maintain.

## Why Simple Approach is Best

### **✅ What You GET:**

- Language persistence across app restarts
- Loading states while loading saved language
- Error handling if storage fails
- Clean, simple code
- Easy to debug and modify
- Professional implementation

### **❌ What You DON'T NEED (Complex Approach):**

- `extraReducers` complexity
- `createAsyncThunk` learning curve
- More boilerplate code
- Harder to understand and maintain
- Overkill for your app size

## How AsyncStorage Works

1. **App Launch**: `loadSavedLanguage` reads the saved language from AsyncStorage
2. **Language Change**: `saveLanguage` saves the new language to AsyncStorage
3. **Persistence**: Language preference survives app restarts
4. **Fallback**: If AsyncStorage fails, it falls back to the default language

## Benefits of This Implementation

✅ **Persistent**: Language choice survives app restarts
✅ **Error Handling**: Graceful fallback if storage fails
✅ **Loading States**: Shows loading indicators during operations
✅ **Async Operations**: Non-blocking language changes
✅ **Redux Integration**: Maintains single source of truth
✅ **Simple & Clean**: Easy to understand and maintain

## Testing AsyncStorage

1. **Change language** in your app
2. **Close the app completely** (force stop)
3. **Reopen the app** - your language choice should be remembered

## Troubleshooting AsyncStorage

- **Language not persisting**: Check if AsyncStorage is properly installed
- **App crashes on language change**: Verify error handling in the hooks
- **Loading state stuck**: Check if the async operations complete properly

## When to Consider Complex Approach Later

Only upgrade to the complex `extraReducers` approach if you need:

- Multiple async operations
- Complex state management
- Advanced error handling
- Team is experienced with Redux Toolkit

## Final Recommendation

**Use the Simple AsyncStorage Approach** because:

1. **It's easier** - Less code, less complexity
2. **It's faster** - Get it working in minutes, not hours
3. **It's maintainable** - Easy to understand and modify
4. **It's professional** - Still follows best practices
5. **It's perfect for your app** - Matches your current complexity level

**Start simple, get it working, then optimize later if needed!** 🎯

This approach gives you 90% of the benefits with 50% of the complexity. Perfect for your current needs!

---

## 🎯 Summary: What You Get After Adding AsyncStorage

### ✅ **Immediate Benefits:**

- **Language persistence** - User's choice remembered across app restarts
- **Better UX** - No need to select language every time
- **Professional feel** - App remembers user preferences like real apps do

### ✅ **Technical Benefits:**

- **Loading states** - Shows spinner while loading saved language
- **Error handling** - Graceful fallback if storage fails
- **Async operations** - Non-blocking language changes
- **Redux integration** - Maintains single source of truth

### ✅ **User Experience:**

- **Faster app startup** - Language loads from storage
- **Consistent experience** - Same language every time
- **User satisfaction** - App respects their choices

### 🚀 **Ready to Implement?**

1. **Install AsyncStorage** (1 minute)
2. **Copy the code** from this guide (5 minutes)
3. **Test it** - change language and restart app (2 minutes)
4. **Enjoy persistent language preferences!** 🎉

**Total implementation time: Less than 10 minutes!**

### Why Use AsyncStorage?

When users close and reopen your app, their language preference should be remembered. AsyncStorage allows you to save the selected language locally on the device.

### Install AsyncStorage

```bash
npm install @react-native-async-storage/async-storage
```

### Update Your Redux Slice

#### Update `redux/store/language/AppLanguageSlice.js`:

```javascript
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Async thunk to load saved language
export const loadSavedLanguage = createAsyncThunk(
  "language/loadSavedLanguage",
  async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem("selectedLanguage");
      return savedLanguage || "en"; // Default to English if nothing saved
    } catch (error) {
      console.error("Error loading saved language:", error);
      return "en"; // Fallback to English
    }
  }
);

// Async thunk to save language
export const saveLanguage = createAsyncThunk(
  "language/saveLanguage",
  async (language) => {
    try {
      await AsyncStorage.setItem("selectedLanguage", language);
      return language;
    } catch (error) {
      console.error("Error saving language:", error);
      throw error;
    }
  }
);

const AppLanguageSlice = createSlice({
  name: "language",
  initialState: {
    selectedLanguage: "en",
    isRTL: false,
    isLoading: false,
    error: null,
  },
  reducers: {
    setGlobalLanguage: (state, action) => {
      const lang = action.payload;
      state.selectedLanguage = lang;
      state.isRTL = lang === "ar";
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle loadSavedLanguage
      .addCase(loadSavedLanguage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadSavedLanguage.fulfilled, (state, action) => {
        const lang = action.payload;
        state.selectedLanguage = lang;
        state.isRTL = lang === "ar";
        state.isLoading = false;
      })
      .addCase(loadSavedLanguage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      // Handle saveLanguage
      .addCase(saveLanguage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveLanguage.fulfilled, (state, action) => {
        const lang = action.payload;
        state.selectedLanguage = lang;
        state.isRTL = lang === "ar";
        state.isLoading = false;
      })
      .addCase(saveLanguage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { setGlobalLanguage } = AppLanguageSlice.actions;
export default AppLanguageSlice.reducer;
```

### Update Your Localization Hook

#### Update `hooks/useLocalization.js`:

```javascript
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import {
  setGlobalLanguage,
  loadSavedLanguage,
  saveLanguage,
} from "../redux/store/language/AppLanguageSlice";
import i18n from "../i18n";

export const useLocalization = () => {
  const { t, i18n: i18nInstance } = useTranslation();
  const dispatch = useDispatch();
  const { selectedLanguage, isRTL, isLoading, error } = useSelector(
    (state) => state.language
  );

  // Load saved language when component mounts
  useEffect(() => {
    dispatch(loadSavedLanguage());
  }, [dispatch]);

  // Update i18n when language changes
  useEffect(() => {
    if (selectedLanguage) {
      i18nInstance.changeLanguage(selectedLanguage);
    }
  }, [selectedLanguage, i18nInstance]);

  const changeLanguage = async (language) => {
    try {
      // Save to AsyncStorage and update Redux
      await dispatch(saveLanguage(language)).unwrap();
      // Update i18n immediately
      i18nInstance.changeLanguage(language);
    } catch (error) {
      console.error("Failed to change language:", error);
      // Fallback: update Redux without saving
      dispatch(setGlobalLanguage(language));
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
  };
};
```

### Update Your App.js to Handle Loading

#### Update `App.js`:

```javascript
import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import "./i18n"; // Import i18n configuration
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import LanguageScreen from "./components/LanguageScreen";
import EducationContent from "./components/EducationContent";
import { useLocalization } from "./hooks/useLocalization";

function AppContent() {
  const { isLoading, error } = useLocalization();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading your preferences...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.errorSubtext}>Please restart the app</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LanguageScreen />
      <EducationContent />
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6c757d",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8d7da",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#721c24",
    textAlign: "center",
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: "#721c24",
    textAlign: "center",
  },
});
```

### Update Your LanguageScreen to Show Loading State

#### Update `components/LanguageScreen.js`:

```javascript
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useLocalization } from "../hooks/useLocalization";

export default function LanguageScreen() {
  const [visible, setVisible] = useState(false);
  const { t, changeLanguage, currentLanguage, isLoading } = useLocalization();

  const selectLanguage = async (lang) => {
    try {
      await changeLanguage(lang);
      setVisible(false);
    } catch (error) {
      console.error("Failed to change language:", error);
      // You could show an error message here
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading language preferences...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {currentLanguage
          ? t("language.selected", { language: t(`common.${currentLanguage}`) })
          : t("language.noSelection")}
      </Text>

      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>{t("language.select")}</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.title}>{t("language.select")}</Text>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "en" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("en")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "en" && styles.selectedText,
                ]}
              >
                {t("common.english")}
              </Text>
              {currentLanguage === "en" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "hi" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("hi")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "hi" && styles.selectedText,
                ]}
              >
                {t("common.hindi")}
              </Text>
              {currentLanguage === "hi" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable
              style={[
                styles.option,
                currentLanguage === "ar" && styles.selectedOption,
              ]}
              onPress={() => selectLanguage("ar")}
            >
              <Text
                style={[
                  styles.optionText,
                  currentLanguage === "ar" && styles.selectedText,
                ]}
              >
                {t("common.arabic")}
              </Text>
              {currentLanguage === "ar" && <Text style={styles.tick}>✓</Text>}
            </Pressable>

            <Pressable style={styles.cancel} onPress={() => setVisible(false)}>
              <Text style={styles.cancelText}>{t("language.cancel")}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // ... existing styles ...
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6c757d",
  },
});
```

### How AsyncStorage Works

1. **App Launch**: `loadSavedLanguage` thunk reads the saved language from AsyncStorage
2. **Language Change**: `saveLanguage` thunk saves the new language to AsyncStorage
3. **Persistence**: Language preference survives app restarts
4. **Fallback**: If AsyncStorage fails, it falls back to the default language

### Benefits of This Implementation

✅ **Persistent**: Language choice survives app restarts
✅ **Error Handling**: Graceful fallback if storage fails
✅ **Loading States**: Shows loading indicators during operations
✅ **Async Operations**: Non-blocking language changes
✅ **Redux Integration**: Maintains single source of truth

### Testing AsyncStorage

1. **Change language** in your app
2. **Close the app completely** (force stop)
3. **Reopen the app** - your language choice should be remembered

### Troubleshooting AsyncStorage

- **Language not persisting**: Check if AsyncStorage is properly installed
- **App crashes on language change**: Verify error handling in the thunks
- **Loading state stuck**: Check if the async operations complete properly

This AsyncStorage implementation ensures your users' language preferences are always remembered, providing a much better user experience!
