/**
 * Applied Coupons Screen
 */
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useAppliedCoupons } from '../services/AppliedCouponsContext';
import { formatDate } from '../utils/formatUtils';
import {
  getDiscountDisplayText,
  isExpired,
} from '../utils/validationUtils';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import ActionButton from '../components/ActionButton';
import StatusBadge from '../components/StatusBadge';
import { colors, radii, shadows, spacing } from '../theme';

const AppliedCouponsScreen = () => {
  const { appliedCoupons, removeCoupon, clearAllCoupons } =
    useAppliedCoupons();

  const handleRemove = (coupon) => {
    removeCoupon(coupon);
  };

  const handleClearAll = () => {
    if (appliedCoupons.length === 0) return;
    clearAllCoupons();
  };

  if (appliedCoupons.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState message="No coupons applied yet" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        eyebrow="Saved for later"
        title="Applied coupons"
        subtitle="Your current checkout-ready coupon stack"
        right={
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{appliedCoupons.length}</Text>
          </View>
        }
      />

      <FlatList
        data={appliedCoupons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AppliedCouponItem coupon={item} onRemove={() => handleRemove(item)} />
        )}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footerAction}>
        <ActionButton label="Clear all coupons" onPress={handleClearAll} variant="danger" />
      </View>
    </SafeAreaView>
  );
};

const AppliedCouponItem = ({ coupon, onRemove }) => {
  const expired = isExpired(coupon.expiryDate);

  return (
    <View style={[styles.card, expired && styles.expiredCard]}>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.code}>{coupon.code}</Text>
          <StatusBadge
            label={expired ? 'Expired' : 'Active'}
            tone={expired ? 'danger' : 'success'}
          />
        </View>

        <Text style={styles.discount}>
          {getDiscountDisplayText(coupon)}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {coupon.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.expiry}>
            Exp: {formatDate(coupon.expiryDate)}
          </Text>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={onRemove}
          >
            <Text style={styles.removeButtonText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  countBadge: {
    minWidth: 44,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    alignItems: 'center',
  },
  countText: {
    color: colors.surface,
    fontWeight: '900',
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingBottom: 90,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  expiredCard: {
    opacity: 0.7,
    borderColor: colors.border,
  },
  cardContent: {
    padding: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  code: {
    fontSize: 17,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 1,
  },
  discount: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  expiry: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '700',
  },
  removeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.pill,
  },
  removeButtonText: {
    fontSize: 11,
    fontWeight: '900',
    color: colors.danger,
  },
  footerAction: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
});

export default AppliedCouponsScreen;
