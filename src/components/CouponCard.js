/**
 * Reusable CouponCard Component
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnimatedCard from './AnimatedCard';
import StatusBadge from './StatusBadge';
import { colors, radii, shadows, spacing } from '../theme';
import { formatDate } from '../utils/formatUtils';
import {
  getCouponTypeText,
  getDiscountDisplayText,
  isExpired,
} from '../utils/validationUtils';

const CouponCard = ({ coupon, onPress }) => {
  const expired = isExpired(coupon.expiryDate);

  return (
    <AnimatedCard
      onPress={onPress}
      delay={80}
      style={[styles.card, expired && styles.expiredCard]}
    >
      <View style={styles.header}>
        <View style={styles.codeBlock}>
          <Text style={styles.type}>{getCouponTypeText(coupon.type)}</Text>
          <Text style={styles.code}>{coupon.code}</Text>
        </View>
        <StatusBadge
          label={expired ? 'Expired' : 'Active'}
          tone={expired ? 'danger' : 'success'}
        />
      </View>

      <Text style={styles.discount}>{getDiscountDisplayText(coupon)}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {coupon.description}
      </Text>

      <View style={styles.footer}>
        <View>
          <Text style={styles.metaLabel}>Minimum order</Text>
          <Text style={styles.metaValue}>₹{coupon.minOrderValue}</Text>
        </View>
        <View style={styles.rightMeta}>
          <Text style={styles.metaLabel}>Expires</Text>
          <Text style={styles.metaValue}>{formatDate(coupon.expiryDate)}</Text>
        </View>
      </View>
    </AnimatedCard>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  expiredCard: {
    opacity: 0.7,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  codeBlock: {
    flex: 1,
    paddingRight: spacing.md,
  },
  type: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  code: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 1,
  },
  discount: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  rightMeta: {
    alignItems: 'flex-end',
  },
  metaLabel: {
    fontSize: 11,
    color: colors.faint,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '800',
  },
});

export default CouponCard;
