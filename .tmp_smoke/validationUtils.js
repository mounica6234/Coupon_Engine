/**
 * Coupon Validation Utility
 * Contains business logic for validating coupons
 */

/**
 * Check if a coupon is expired
 * @param {string} expiryDate - Expiry date in YYYY-MM-DD format
 * @returns {boolean} True if expired
 */
const isExpired = (expiryDate) => {
  const expiry = new Date(expiryDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return expiry < today;
};

/**
 * Check if cart total meets minimum order value
 * @param {number} cartTotal - Total cart amount
 * @param {number} minOrderValue - Minimum required order value
 * @returns {boolean} True if cart total meets minimum
 */
const meetsMinimumOrderValue = (cartTotal, minOrderValue) => {
  return cartTotal >= minOrderValue;
};

/**
 * Validate coupon against all rules
 * @param {object} coupon - Coupon object
 * @param {number} cartTotal - Total cart amount
 * @returns {object} Validation result with success status and message
 */
const validateCoupon = (coupon, cartTotal) => {
  if (!coupon) {
    return {
      valid: false,
      message: 'Coupon code not found',
    };
  }

  if (isExpired(coupon.expiryDate)) {
    return {
      valid: false,
      message: `This coupon expired on ${coupon.expiryDate}`,
    };
  }

  if (!meetsMinimumOrderValue(cartTotal, coupon.minOrderValue)) {
    return {
      valid: false,
      message: `Minimum order value of ₹${coupon.minOrderValue} required. Current cart: ₹${cartTotal}`,
    };
  }

  return {
    valid: true,
    message: 'Coupon is valid!',
  };
};

/**
 * Calculate discount amount
 * @param {object} coupon - Coupon object
 * @param {number} cartTotal - Total cart amount
 * @returns {number} Discount amount
 */
const calculateDiscount = (coupon, cartTotal) => {
  if (coupon.type === 'percentage') {
    return (cartTotal * coupon.value) / 100;
  } else if (coupon.type === 'flat') {
    return coupon.value;
  } else if (coupon.type === 'freeShipping') {
    return coupon.value;
  }
  return 0;
};

/**
 * Calculate final price after discount
 * @param {number} cartTotal - Total cart amount
 * @param {number} discount - Discount amount
 * @returns {number} Final price
 */
const calculateFinalPrice = (cartTotal, discount) => {
  return Math.max(0, cartTotal - discount);
};

/**
 * Get display text for coupon discount
 * @param {object} coupon - Coupon object
 * @returns {string} Display text (e.g., "20% off" or "₹100 off")
 */
const getDiscountDisplayText = (coupon) => {
  if (coupon.type === 'percentage') {
    return `${coupon.value}% off`;
  } else if (coupon.type === 'flat') {
    return `₹${coupon.value} off`;
  } else if (coupon.type === 'freeShipping') {
    return `Free shipping`;
  }
  return '';
};

/**
 * Get status badge text
 * @param {object} coupon - Coupon object
 * @returns {string} Status text
 */
const getStatusText = (coupon) => {
  return isExpired(coupon.expiryDate) ? 'Expired' : 'Active';
};

/**
 * Get coupon type display text
 * @param {string} type - Coupon type
 * @returns {string} Display text
 */
const getCouponTypeText = (type) => {
  const typeMap = {
    percentage: 'Percentage Off',
    flat: 'Flat Discount',
    freeShipping: 'Free Shipping',
  };
  return typeMap[type] || type;
};

module.exports = { isExpired, meetsMinimumOrderValue, validateCoupon, calculateDiscount, calculateFinalPrice, getDiscountDisplayText, getStatusText, getCouponTypeText };