/**
 * Alert Banner Component
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, radii, spacing } from '../theme';

const AlertBanner = ({ type = 'success', message, onDismiss }) => {
  const typeStyles = {
    success: {
      backgroundColor: colors.successSoft,
      borderColor: '#86efac',
      color: colors.success,
      emoji: '✓',
    },
    error: {
      backgroundColor: colors.dangerSoft,
      borderColor: '#fecaca',
      color: colors.danger,
      emoji: '✕',
    },
    warning: {
      backgroundColor: colors.warningSoft,
      borderColor: '#fde68a',
      color: colors.warning,
      emoji: '!',
    },
    info: {
      backgroundColor: colors.primarySoft,
      borderColor: '#bfdbfe',
      color: colors.primaryDark,
      emoji: 'ℹ',
    },
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: style.backgroundColor,
          borderColor: style.borderColor,
        },
      ]}
    >
      <Text style={[styles.emoji, { color: style.color }]}>{style.emoji}</Text>
      <Text style={[styles.message, { color: style.color }]} numberOfLines={3}>
        {message}
      </Text>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss}>
          <Text style={[styles.close, { color: style.color }]}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
  },
  emoji: {
    fontSize: 18,
    marginRight: 10,
    fontWeight: '700',
  },
  message: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
  close: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 10,
  },
});

export default AlertBanner;
