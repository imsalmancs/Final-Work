import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import theme from "../utils/theme";

export default function CommentListScreen() {
  const { name, email, body } = useLocalSearchParams();

  return (
    <View style={styles.mainView}>
      <View style={styles.secondView} >
        <Text style={styles.name}>{name}</Text>
        <Text>{email}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: theme.flex.one,
    padding: theme.padding.large
  },
  secondView: {
    backgroundColor: theme.colors.text,
    padding: theme.padding.large,
    borderRadius: theme.radius.medium,
    elevation: theme.elevation.low,
  },
  name: { 
    fontWeight: theme.font.bold, 
    fontSize: theme.font.regular 
  },
  body: { 
    marginTop: theme.margin.medium 
  },
})