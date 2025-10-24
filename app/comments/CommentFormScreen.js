import React from 'react';
import { View, Text,} from 'react-native';
import theme from '../utils/theme';
import { StyleSheet } from 'react-native';

export default function CommentFormScreen() {
  return (
    <View style={Styles.form}>
      <Text>Comment Form Screen (For add/edit later)</Text>
    </View>
  );
}

const Styles = StyleSheet.create({
  form: { 
    flex: theme.flex.one, 
    justifyContent: theme.align.center, 
    alignItems: theme.align.center 
  },
})