export function normalizePhone(phone) {
  if (!phone) return '';
  const trimmed = String(phone).trim();
  const plus = trimmed.startsWith('+') ? '+' : '';
  const digits = trimmed.replace(/[^0-9]/g, '');
  return plus + digits;
}

export function isValidPhone(phone) {
  const normalized = normalizePhone(phone);
  const digits = normalized.replace('+', '');
  return digits.length >= 7;
}
