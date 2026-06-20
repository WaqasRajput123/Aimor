/**
 * Format a price value to Pakistani Rupee (PKR) string.
 * @param {number} amount
 * @param {string} currency - defaults to 'PKR'
 * @returns {string}
 */
export const formatPrice = (amount, currency = 'PKR') => {
  if (isNaN(amount) || amount === null || amount === undefined) return `${currency} 0`
  return `${currency} ${Number(amount).toLocaleString('en-PK')}`
}

/**
 * Calculate discount percentage between original and sale price.
 * @param {number} original
 * @param {number} discounted
 * @returns {number}
 */
export const calcDiscount = (original, discounted) => {
  if (!original || !discounted || original <= discounted) return 0
  return Math.round(((original - discounted) / original) * 100)
}
