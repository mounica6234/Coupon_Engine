/**
 * Mock Coupon Data Service
 * Simulates API responses with mock coupon data
 */

const MOCK_COUPONS = [
  {
    id: '1',
    code: 'SAVE20',
    type: 'percentage',
    value: 20,
    description: '20% off on all courses',
    minOrderValue: 500,
    expiryDate: '2027-12-31',
    applicableCategories: ['All courses'],
    isActive: true,
  },
  {
    id: '2',
    code: 'FLAT100',
    type: 'flat',
    value: 100,
    description: '₹100 off on purchases above ₹1000',
    minOrderValue: 1000,
    expiryDate: '2027-11-15',
    applicableCategories: ['All courses'],
    isActive: true,
  },
  {
    id: '3',
    code: 'SHIP50',
    type: 'freeShipping',
    value: 50,
    description: 'Free shipping on orders above ₹500',
    minOrderValue: 500,
    expiryDate: '2027-12-20',
    applicableCategories: ['All courses'],
    isActive: true,
  },
  {
    id: '4',
    code: 'SCIENCE15',
    type: 'percentage',
    value: 15,
    description: '15% off on Science courses',
    minOrderValue: 300,
    expiryDate: '2024-06-30', // Expired
    applicableCategories: ['Science only'],
    isActive: false,
  },
  {
    id: '5',
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    description: '10% off for new users',
    minOrderValue: 200,
    expiryDate: '2027-12-25',
    applicableCategories: ['All courses'],
    isActive: true,
  },
  {
    id: '6',
    code: 'MATH25',
    type: 'percentage',
    value: 25,
    description: '25% off on Math courses',
    minOrderValue: 400,
    expiryDate: '2027-08-31',
    applicableCategories: ['Math only'],
    isActive: true,
  },
  {
    id: '7',
    code: 'FLAT200',
    type: 'flat',
    value: 200,
    description: '₹200 off on purchases above ₹2000',
    minOrderValue: 2000,
    expiryDate: '2024-05-20', // Expired
    applicableCategories: ['All courses'],
    isActive: false,
  },
  {
    id: '8',
    code: 'SUMMER30',
    type: 'percentage',
    value: 30,
    description: '30% off summer sale',
    minOrderValue: 1000,
    expiryDate: '2027-09-30',
    applicableCategories: ['All courses'],
    isActive: true,
  },
  {
    id: '9',
    code: 'SHIP25',
    type: 'freeShipping',
    value: 25,
    description: 'Free shipping sitewide',
    minOrderValue: 300,
    expiryDate: '2024-04-15', // Expired
    applicableCategories: ['All courses'],
    isActive: false,
  },
  {
    id: '10',
    code: 'ENGLISH12',
    type: 'percentage',
    value: 12,
    description: '12% off on English courses',
    minOrderValue: 250,
    expiryDate: '2027-10-31',
    applicableCategories: ['English only'],
    isActive: true,
  },
];

/**
 * Simulates fetching coupons from API
 * @returns {Promise} Resolves with coupon list
 */
const fetchCoupons = () => {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      resolve(MOCK_COUPONS);
    }, 500);
  });
};

/**
 * Simulates fetching a single coupon by code
 * @param {string} code - Coupon code
 * @returns {Promise} Resolves with coupon object or null
 */
const fetchCouponByCode = (code) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const coupon = MOCK_COUPONS.find(
        (c) => c.code.toUpperCase() === code.toUpperCase()
      );
      resolve(coupon || null);
    }, 300);
  });
};

/**
 * Simulates fetching a single coupon by ID
 * @param {string} id - Coupon ID
 * @returns {Promise} Resolves with coupon object
 */
const fetchCouponById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const coupon = MOCK_COUPONS.find((c) => c.id === id);
      resolve(coupon);
    }, 300);
  });
};

module.exports = { fetchCoupons, fetchCouponByCode, fetchCouponById };