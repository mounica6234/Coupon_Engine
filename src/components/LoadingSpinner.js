/**
 * Loading Spinner Component
 */
import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../theme';

const LoadingSpinner = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  card: {
    padding: spacing.xl,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    ...shadows.card,
  },
});

export default LoadingSpinner;
