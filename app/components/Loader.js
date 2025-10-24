import React from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import theme from "../utils/theme";

export default function Loader({ text = "Loading..." }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={theme.indicator.large} color={theme.colors.textPrimary} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: theme.align.center,
    alignItems: theme.align.center,
    backgroundColor: theme.colors.background,
    width: theme.width.full,
    height: theme.width.full
  },
  text: {
    marginTop: theme.margin.medium,
    color: theme.colors.textSecondary,
    fontSize: theme.font.regular,
  },
})