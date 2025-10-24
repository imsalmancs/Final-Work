import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../utils/theme';

export default function PostListScreen() {
  return (
    <View style={styles.view}>
      <Text>Post List Screen (Not used yet)</Text>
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