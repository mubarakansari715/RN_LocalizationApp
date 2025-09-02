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
