export function isValidContact(val) {
  const v = val.trim();
  const digits = v.replace(/\D/g, '');
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) || (/^[+\d][\d\s().-]{5,}$/.test(v) && digits.length >= 7 && digits.length <= 15);
}
