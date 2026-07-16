/**
 * Coupon Detail Screen
 */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { fetchCouponById } from '../services/couponApi';
import { formatDate, formatCurrency } from '../utils/formatUtils';
import {
  getDiscountDisplayText,
  isExpired,
} from '../utils/validationUtils';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertBanner from '../components/AlertBanner';
import ActionButton from '../components/ActionButton';
import StatusBadge from '../components/StatusBadge';
import { useAppliedCoupons } from '../services/AppliedCouponsContext';
import { colors, radii, shadows, spacing } from '../theme';

const CouponDetailScreen = ({ route, navigation }) => {
  const { couponId } = route.params;
  const { addCoupon } = useAppliedCoupons();
  const [coupon, setCoupon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadCoupon();
  }, [couponId]);

  const loadCoupon = async () => {
    try {
      setLoading(true);
      const data = await fetchCouponById(couponId);
      setCoupon(data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load coupon details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = async () => {
    if (coupon) {
      await Clipboard.setStringAsync(coupon.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApplyCoupon = () => {
    if (coupon) {
      addCoupon(coupon);
      Alert.alert(
        'Success',
        `Coupon ${coupon.code} has been added to applied coupons!`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Applied'),
          },
        ]
      );
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!coupon) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Coupon not found</Text>
      </SafeAreaView>
    );
  }

  const expired = isExpired(coupon.expiryDate);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {expired && (
          <AlertBanner type="error" message="This coupon has expired and cannot be used" />
        )}

        <View style={styles.heroCard}>
          <View style={styles.header}>
            <Text style={styles.code}>{coupon.code}</Text>
            <StatusBadge
              label={expired ? 'Expired' : 'Active'}
              tone={expired ? 'danger' : 'success'}
            />
          </View>

          <Text style={styles.discount}>{getDiscountDisplayText(coupon)}</Text>
          <Text style={styles.description}>{coupon.description}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <DetailItem label="Type" value={coupon.type} />
          <DetailItem label="Discount Value" value={coupon.type === 'percentage' ? `${coupon.value}%` : `₹${coupon.value}`} />
          <DetailItem label="Minimum Order" value={formatCurrency(coupon.minOrderValue)} />
          <DetailItem label="Expires On" value={formatDate(coupon.expiryDate)} />
          <DetailItem label="Applicable To" value={coupon.applicableCategories.join(', ')} />
        </View>

        <View style={styles.buttonContainer}>
          <ActionButton
            label={copied ? 'Copied' : 'Copy code'}
            onPress={handleCopyCode}
            variant="secondary"
            style={styles.action}
          />

         {/* <ActionButton
            label={expired ? 'Cannot apply' : 'Apply coupon'}
            onPress={handleApplyCoupon}
            disabled={expired}
            style={styles.action}
          />  */}
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const DetailItem = ({ label, value }) => (
  <View style={styles.detailItem}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  code: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 1,
  },
  discount: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 16,
    color: colors.muted,
    lineHeight: 24,
  },
  detailsContainer: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.muted,
  },
  detailValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '800',
    flexShrink: 1,
    textAlign: 'right',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  action: {
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    color: colors.danger,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default CouponDetailScreen;
