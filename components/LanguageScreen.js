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
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#f2f2f2",
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedOption: {
    backgroundColor: "#e3f2fd",
    borderWidth: 2,
    borderColor: "#1e90ff",
  },
  optionText: {
    fontSize: 16,
  },
  selectedText: {
    fontWeight: "bold",
  },
  tick: {
    fontSize: 18,
    color: "#1e90ff",
    fontWeight: "bold",
  },
  cancel: {
    marginTop: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  cancelText: {
    color: "#1e90ff",
    fontWeight: "600",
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
});
