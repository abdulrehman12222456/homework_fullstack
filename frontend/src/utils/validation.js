// Same rules as the backend, so people see mistakes before submitting.
export const REQUIRED = 'Please fill in this field.';

const PK_MOBILE = /^03\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizePhone = (v = '') => {
  let digits = v.replace(/[^\d+]/g, '');
  if (digits.startsWith('+92')) digits = `0${digits.slice(3)}`;
  return digits.replace(/\D/g, '');
};

export const rules = {
  required: (v) => (String(v ?? '').trim() ? '' : REQUIRED),
  name: (v) => {
    if (!v?.trim()) return REQUIRED;
    if (v.trim().length < 2) return 'Enter your full name.';
    if (!/^[\p{L} .'’]+$/u.test(v.trim())) return 'Use letters and spaces only.';
    return '';
  },
  phone: (v) => {
    if (!v?.trim()) return REQUIRED;
    return PK_MOBILE.test(normalizePhone(v)) ? '' : 'Enter a mobile number like 0300 1234567.';
  },
  email: (v) => {
    if (!v?.trim()) return REQUIRED;
    return EMAIL.test(v.trim()) ? '' : 'Enter a valid email address.';
  },
  identifier: (v) => {
    if (!v?.trim()) return REQUIRED;
    if (v.includes('@')) return EMAIL.test(v.trim()) ? '' : 'Enter a valid email address.';
    return PK_MOBILE.test(normalizePhone(v)) ? '' : 'Enter your email or a mobile number like 0300 1234567.';
  },
  password: (v) => {
    if (!v) return REQUIRED;
    if (v.length < 8) return 'Use at least 8 characters.';
    if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Include at least one letter and one number.';
    return '';
  },
  number: (min, max, label) => (v) => {
    if (v === '' || v === undefined) return REQUIRED;
    const n = Number(v);
    if (!Number.isInteger(n) || n < min || n > max) return `Enter ${label} between ${min.toLocaleString()} and ${max.toLocaleString()}.`;
    return '';
  },
  length: (min, max) => (v) => {
    if (!v?.trim()) return REQUIRED;
    const len = v.trim().length;
    if (len < min) return `Please write at least ${min} characters.`;
    if (len > max) return `Please keep it under ${max} characters.`;
    return '';
  },
};

// Runs every rule and returns { field: message } for the ones that fail
export function validate(values, schema) {
  const errors = {};
  Object.entries(schema).forEach(([field, rule]) => {
    const message = rule(values[field]);
    if (message) errors[field] = message;
  });
  return errors;
}
