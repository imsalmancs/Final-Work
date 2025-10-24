import React from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, } from "react-native";
import theme from "../utils/theme";

export default function CustomModal(props) {
  const { visible, title = "Modal", fields = [], onSave, onCancel, saveText = "Save", cancelText = "Cancel", } = props;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.modelView}>
        <View style={styles.childView}>
          <Text style={styles.title}>{title}</Text>

          {fields.map((item, index) => (
            <View key={index} style={styles.mapView}>
              {item.label ? <Text style={styles.label}>{item.label}</Text> : null}
              <TextInput
                placeholder={item.placeholder}
                value={item.value}
                onChangeText={item.onChange}
                multiline={item.multiline}
                style={styles.input}
              />
            </View>
          ))}

          <View style={styles.buttonView}>
            <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
              <Text style={styles.cancel}>{cancelText}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onSave} style={styles.saveButton}>
              <Text style={styles.cancel}>{saveText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modelView: {
    width: theme.width.full,
    height: theme.width.full,
    justifyContent: theme.align.center,
    alignItems: theme.align.center,
    backgroundColor: theme.colors.model,
  },
  childView: {
    backgroundColor: theme.colors.text,
    width: "90%",
    borderRadius: theme.radius.medium,
    padding: theme.padding.large,
    elevation: theme.elevation.medium,
  },
  title: {
    fontWeight: theme.font.bold,
    fontSize: theme.font.large,
    marginBottom: theme.margin.medium,
    textAlign: theme.align.center,
  },
  mapView: {
    marginBottom: theme.margin.medium,
  },
  label: {
    marginBottom: theme.margin.extraSmall,
    fontWeight: theme.font.mediumBold,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: theme.radius.small,
    padding: theme.padding.small,
  },
  buttonView: {
    flexDirection: theme.flex.row,
    justifyContent: theme.flex.between,
    marginTop: theme.margin.medium,
  },
  cancel: {
    textAlign: theme.align.center,
    color: theme.colors.text,
  },
  cancelButton: {
    backgroundColor: theme.colors.textSecondary,
    padding: theme.padding.medium,
    borderRadius: theme.radius.small,
    width: theme.width.half,
    marginRight: theme.margin.extraSmall,
  },
  saveButton: {
    backgroundColor: theme.colors.delete,
    padding: theme.padding.medium,
    borderRadius: theme.radius.small,
    width: theme.width.half,
  },
});
