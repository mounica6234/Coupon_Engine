import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radii, spacing } from '../theme';

const variants = {
  primary: {
    button: { backgroundColor: colors.primary, borderColor: colors.primary },
    text: { color: colors.surface },
  },
  secondary: {
    button: { backgroundColor: colors.primarySoft, borderColor: colors.primarySoft },
    text: { color: colors.primaryDark },
  },
  danger: {
    button: { backgroundColor: colors.danger, borderColor: colors.danger },
    text: { color: colors.surface },
  },
  outline: {
    button: { backgroundColor: colors.surface, borderColor: colors.border },
    text: { color: colors.text },
  },
};

const ActionButton = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) => {
  const selected = variants[variant] || variants.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        selected.button,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={selected.text.color} />
      ) : (
        <Text style={[styles.text, selected.text]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.55,
  },
  text: {
    fontSize: 14,
    fontWeight: '800',
  },
});

export default ActionButton;
