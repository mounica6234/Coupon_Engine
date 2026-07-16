import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, radii, spacing } from '../theme';

const StatusBadge = ({ label, tone = 'success' }) => {
  const styleMap = {
    success: { backgroundColor: colors.successSoft, color: colors.success },
    danger: { backgroundColor: colors.dangerSoft, color: colors.danger },
    info: { backgroundColor: colors.primarySoft, color: colors.primaryDark },
    warning: { backgroundColor: colors.warningSoft, color: colors.warning },
  };
  const selected = styleMap[tone] || styleMap.info;

  return (
    <Text
      style={[
        styles.badge,
        { backgroundColor: selected.backgroundColor, color: selected.color },
      ]}
    >
      {label}
    </Text>
  );
};

const styles = StyleSheet.create({
  badge: {
    overflow: 'hidden',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});

export default StatusBadge;
