/**
 * Coupon Validator Screen
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { fetchCouponByCode } from '../services/couponApi';
import {
  validateCoupon,
  calculateDiscount,
  calculateFinalPrice,
} from '../utils/validationUtils';
import { formatCurrency } from '../utils/formatUtils';
import AlertBanner from '../components/AlertBanner';
import ActionButton from '../components/ActionButton';
import ScreenHeader from '../components/ScreenHeader';
import { useAppliedCoupons } from '../services/AppliedCouponsContext';
import { colors, radii, shadows, spacing } from '../theme';

const CouponValidatorScreen = ({ route, navigation }) => {
  const { addCoupon } = useAppliedCoupons();
  const [couponCode, setCouponCode] = useState(route?.params?.couponCode || '');
  const [cartTotal, setCartTotal] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // If navigated with autoApply and couponCode, attempt to validate and apply
  React.useEffect(() => {
    const { autoApply } = route?.params || {};
    if (autoApply && couponCode) {
      // If cartTotal is provided, parse and auto-validate/apply
      const providedCart = route?.params?.cartTotal;
      if (providedCart) {
        setCartTotal(String(providedCart));
        // perform validation then apply
        (async () => {
          setLoading(true);
          try {
            const coupon = await fetchCouponByCode(couponCode);
            const cartAmount = parseFloat(providedCart);
            const validation = validateCoupon(coupon, cartAmount);
            if (validation.valid) {
              addCoupon(coupon);
              setFeedback({ type: 'success', message: 'Coupon applied successfully!' });
              navigation.navigate('Applied');
            } else {
              setFeedback({ type: 'error', message: validation.message });
            }
          } catch (err) {
            setFeedback({ type: 'error', message: 'Failed to validate coupon' });
          } finally {
            setLoading(false);
          }
        })();
      } else {
        // No cart total; just focus the validator with prefilled code so user can enter cart total
        setFeedback({ type: 'info', message: 'Enter cart total to validate and apply coupon' });
      }
    }
  }, [route?.params, couponCode]);

  const handleValidate = async () => {
    setValidationResult(null);
    setFeedback(null);

    if (!couponCode.trim()) {
      setFeedback({ type: 'error', message: 'Please enter a coupon code' });
      return;
    }

    if (!cartTotal.trim() || isNaN(cartTotal) || parseFloat(cartTotal) < 0) {
      setFeedback({ type: 'error', message: 'Please enter a valid cart total' });
      return;
    }

    try {
      setLoading(true);
      const coupon = await fetchCouponByCode(couponCode);
      const cartAmount = parseFloat(cartTotal);
      const validation = validateCoupon(coupon, cartAmount);

      if (validation.valid) {
        const discount = calculateDiscount(coupon, cartAmount);
        const finalPrice = calculateFinalPrice(cartAmount, discount);

        setValidationResult({
          valid: true,
          coupon,
          cartTotal: cartAmount,
          discount,
          finalPrice,
        });
      } else {
        setValidationResult({
          valid: false,
          message: validation.message,
        });
      }
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to validate coupon' });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (validationResult?.valid && validationResult?.coupon) {
      addCoupon(validationResult.coupon);
      setCouponCode('');
      setCartTotal('');
      setValidationResult(null);
      setFeedback({ type: 'success', message: 'Coupon applied successfully!' });
    }
  };

  const handleClear = () => {
    setCouponCode('');
    setCartTotal('');
    setValidationResult(null);
    setFeedback(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ScreenHeader
            eyebrow="Instant validation"
            title="Validate coupon"
            subtitle="Check eligibility and preview checkout savings"
          />

          {feedback && (
            <AlertBanner
              type={feedback.type}
              message={feedback.message}
              onDismiss={() => setFeedback(null)}
            />
          )}

          <View style={styles.inputSection}>
            <Text style={styles.label}>Coupon Code</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter coupon code (e.g., SAVE20)"
              placeholderTextColor={colors.faint}
              value={couponCode}
              onChangeText={(value) => setCouponCode(value.toUpperCase())}
              editable={!loading}
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.label}>Cart Total</Text>
            <View style={styles.currencyInput}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={[styles.input, styles.currencyTextInput]}
                placeholder="Enter cart total"
                placeholderTextColor={colors.faint}
                value={cartTotal}
                onChangeText={setCartTotal}
                editable={!loading}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <ActionButton
            label="Validate coupon"
            onPress={handleValidate}
            loading={loading}
            style={styles.validateButton}
          />

          {validationResult && (
            <View style={[styles.resultContainer, validationResult.valid ? styles.successContainer : styles.errorContainer]}>
              <Text style={[styles.resultTitle, !validationResult.valid && styles.invalidTitle]}>
                {validationResult.valid ? 'Valid coupon' : 'Invalid coupon'}
              </Text>

              {validationResult.valid ? (
                <>
                  <Text style={styles.couponCode}>Code: {validationResult.coupon.code}</Text>
                  <Text style={styles.resultText}>Original Price: {formatCurrency(validationResult.cartTotal)}</Text>
                  <Text style={styles.discountText}>Discount: {formatCurrency(validationResult.discount)}</Text>
                  <View style={styles.divider} />
                  <Text style={styles.finalPrice}>Final Price: {formatCurrency(validationResult.finalPrice)}</Text>

                  <ActionButton
                    label="Apply this coupon"
                    onPress={handleApply}
                    variant="secondary"
                    style={styles.applyButton}
                  />
                </>
              ) : (
                <Text style={styles.errorMessage}>{validationResult.message}</Text>
              )}
            </View>
          )}

          <ActionButton label="Clear all" onPress={handleClear} variant="outline" style={styles.clearButton} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  inputSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
  currencyTextInput: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
  },
  currencyInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
    marginRight: spacing.xs,
  },
  validateButton: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  resultContainer: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    ...shadows.card,
  },
  successContainer: {
    backgroundColor: colors.surface,
    borderColor: '#86efac',
  },
  errorContainer: {
    backgroundColor: colors.surface,
    borderColor: '#fecaca',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.success,
    marginBottom: spacing.md,
  },
  invalidTitle: {
    color: colors.danger,
  },
  couponCode: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  resultText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 6,
  },
  discountText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.success,
    marginBottom: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  finalPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.success,
    marginBottom: spacing.md,
  },
  errorMessage: {
    fontSize: 14,
    color: colors.danger,
    marginBottom: spacing.md,
  },
  applyButton: {
    marginTop: spacing.sm,
  },
  clearButton: {
    marginHorizontal: spacing.lg,
  },
});

export default CouponValidatorScreen;
