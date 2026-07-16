/**
 * Context for managing applied coupons state
 */
import React, { createContext, useState, useCallback } from 'react';

export const AppliedCouponsContext = createContext();

export const AppliedCouponsProvider = ({ children }) => {
  const [appliedCoupons, setAppliedCoupons] = useState([]);

  const addCoupon = useCallback((coupon) => {
    setAppliedCoupons((prev) => {
      // Avoid duplicates
      const exists = prev.some((c) => c.code === coupon.code);
      if (exists) return prev;
      return [...prev, coupon];
    });
  }, []);

  const removeCoupon = useCallback((couponOrCode) => {
    const targetCode = typeof couponOrCode === 'string'
      ? couponOrCode
      : couponOrCode?.code;

    setAppliedCoupons((prev) =>
      prev.filter((coupon) => {
        if (typeof couponOrCode !== 'string' && couponOrCode?.id) {
          return coupon.id !== couponOrCode.id;
        }
        return coupon.code !== targetCode;
      })
    );
  }, []);

  const clearAllCoupons = useCallback(() => {
    setAppliedCoupons([]);
  }, []);

  const value = {
    appliedCoupons,
    addCoupon,
    removeCoupon,
    clearAllCoupons,
  };

  return (
    <AppliedCouponsContext.Provider value={value}>
      {children}
    </AppliedCouponsContext.Provider>
  );
};

export const useAppliedCoupons = () => {
  const context = React.useContext(AppliedCouponsContext);
  if (!context) {
    throw new Error(
      'useAppliedCoupons must be used within AppliedCouponsProvider'
    );
  }
  return context;
};
