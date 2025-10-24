import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../utils/theme';

export default function PostFormScreen() {
  return (
    <View style={styles.view}>
      <Text>Post Form Screen (For add/edit later)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: theme.flex.one,
    justifyContent: theme.align.center,
    alignItems: theme.align.center
  },
})