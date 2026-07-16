const fs = require('fs');
const path = require('path');

function transformESMToCJS(srcPath, destPath) {
  let content = fs.readFileSync(srcPath, 'utf8');
  // Remove leading comments that may include export default etc.
  // Convert `export const name =` to `const name =` and collect names
  const exportRegex = /export\s+const\s+(\w+)\s*=\s*/g;
  const names = [];
  content = content.replace(exportRegex, (match, p1) => {
    names.push(p1);
    return `const ${p1} = `;
  });

  // If there are no exports, just copy
  const exportList = names.length ? `module.exports = { ${names.join(', ')} };` : '';
  fs.writeFileSync(destPath, content + '\n' + exportList, 'utf8');
  return names;
}

async function run() {
  const tmpDir = path.join('/tmp', 'coupon_engine_smoke');
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir);

  const repoRoot = path.join(__dirname, '..');

  // Files we need
  const files = [
    'src/utils/validationUtils.js',
    'src/services/couponApi.js',
  ];

  for (const f of files) {
    const src = path.join(repoRoot, f);
    const dest = path.join(tmpDir, path.basename(f));
    transformESMToCJS(src, dest);
  }

  // Require the transformed modules
  const validation = require(path.join(tmpDir, 'validationUtils.js'));
  const couponApi = require(path.join(tmpDir, 'couponApi.js'));

  console.log('Running smoke tests...');

  // Test fetchCoupons
  const coupons = await couponApi.fetchCoupons();
  console.log('fetchCoupons returned', coupons.length, 'coupons');
  if (!Array.isArray(coupons) || coupons.length === 0) throw new Error('fetchCoupons failed');

  // Test fetchCouponByCode
  const c = await couponApi.fetchCouponByCode('SAVE20');
  console.log('fetchCouponByCode("SAVE20") =>', c && c.code);
  if (!c || c.code !== 'SAVE20') throw new Error('fetchCouponByCode failed');

  // Test validation utils
  const { validateCoupon, calculateDiscount, calculateFinalPrice, isExpired } = validation;
  // pick a non-expired coupon
  const nonExpired = coupons.filter((cp) => !isExpired(cp.expiryDate) && cp.isActive);
  console.log('Non-expired coupons:', nonExpired.map((c) => `${c.code}(${c.expiryDate})`));
  const sample = nonExpired[0] || coupons[0];
  if (!sample) throw new Error('No coupon available for validation test');
  console.log('Selected sample coupon for validation:', sample.code, sample.expiryDate);
  console.log('isExpired(sample) =>', isExpired(sample.expiryDate));
  const val = validateCoupon(sample, sample.minOrderValue + 1000);
  console.log('validateCoupon =>', val);
  if (isExpired(sample.expiryDate)) {
    if (val.valid) throw new Error('Expected expired coupon to be invalid');
    console.log('Expired coupon correctly reported invalid');
  } else {
    if (!val.valid) throw new Error('Expected valid coupon but got invalid: ' + val.message);
    console.log('Valid coupon correctly reported valid');
  }

  const discount = calculateDiscount(sample, 1000);
  const finalPrice = calculateFinalPrice(1000, discount);
  console.log('calculateDiscount =>', discount, 'finalPrice =>', finalPrice);

  // isExpired should be boolean
  console.log('isExpired sample =>', isExpired(sample.expiryDate));

  console.log('SMOKE TESTS PASSED');
}

run().catch((err) => {
  console.error('SMOKE TESTS FAILED:', err);
  process.exit(1);
});
