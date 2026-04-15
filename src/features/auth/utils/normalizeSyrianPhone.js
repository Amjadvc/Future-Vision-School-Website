export function normalizeSyrianPhone(value = '') {
  const cleaned = value.replace(/\s|-/g, '');

  if (/^09\d{8}$/.test(cleaned)) {
    return `963${cleaned.slice(1)}`;
  }

  if (/^\+9639\d{8}$/.test(cleaned)) {
    return cleaned.slice(1);
  }

  if (/^9639\d{8}$/.test(cleaned)) {
    return cleaned;
  }

  return null;
}

export function isValidSyrianPhone(value = '') {
  return normalizeSyrianPhone(value) !== null;
}
