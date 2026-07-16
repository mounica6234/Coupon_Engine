/**
 * Empty State Component
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../theme';

const EmptyState = ({ message = 'No coupons found' }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>◇</Text>
        <Text style={styles.message}>{message}</Text>
        <Text style={styles.subtext}>Check back later for more offers</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  emoji: {
    fontSize: 44,
    marginBottom: spacing.lg,
    color: colors.primary,
  },
  message: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
  },
});

export default EmptyState;
