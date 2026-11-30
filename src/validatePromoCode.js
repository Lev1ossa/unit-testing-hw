export function validatePromoCode(promoCode) {
  if (typeof promoCode !== 'string') return false;
  if (promoCode.length < 6 || promoCode.length > 12) return false;
  if (/[^A-Z0-9-]/.test(promoCode)) return false;
  if (promoCode.startsWith('-') || promoCode.endsWith('-')) return false;
  if (promoCode.includes('--')) return false;

  return true;
}

const unusedForCi = 1;
