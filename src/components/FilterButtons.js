/**
 * Filter Buttons Component
 */
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ScrollView, View } from 'react-native';
import { colors, radii, spacing } from '../theme';

const FilterButtons = ({ selectedFilter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'percentage', label: 'Percentage Off' },
    { key: 'flat', label: 'Flat Discount' },
    { key: 'freeShipping', label: 'Free Shipping' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {filters.map((filter) => {
          const active = selectedFilter === filter.key;

          return (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.button,
                active && styles.activeButton,
              ]}
              onPress={() => onFilterChange(filter.key)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.buttonText,
                  active && styles.activeButtonText,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    minHeight: 56,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 40,
    minWidth: 72,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.muted,
    textAlign: 'center',
  },
  activeButtonText: {
    color: colors.surface,
  },
});

export default FilterButtons;
