import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../utils/theme';

export default function Button({ title, onPress, buttonStyle, textStyle }) {
  return (
    <TouchableOpacity onPress={onPress} style={buttonStyle ? buttonStyle : styles.button}>
      <Text style={textStyle}> {title} </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.delete,
    padding: theme.padding.medium,
    borderRadius: theme.radius.medium,
    marginTop: theme.margin.medium,
  },
  title: { 
    color: theme.colors.text, 
    fontWeight: theme.font.mediumBold, 
    textAlign: theme.align.center 
  },
})