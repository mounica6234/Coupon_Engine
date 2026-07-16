/**
 * Search Bar Component
 */
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../theme';

const SearchBar = ({ value, onChangeText, placeholder = 'Search coupons...' }) => {
  return (
    <View style={styles.container}>
      <View style={styles.inputShell}>
        <Text style={styles.icon}>⌕</Text>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.faint}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  inputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    ...shadows.card,
  },
  icon: {
    fontSize: 20,
    color: colors.primary,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 15,
    color: colors.text,
  },
});

export default SearchBar;
