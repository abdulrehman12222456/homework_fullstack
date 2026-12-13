class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    if (errors) this.errors = errors;
  }
}

// Wrap async route handlers so errors reach the error middleware
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// "0300 1234567", "0300-1234567" and "+92 300 1234567" all become "03001234567"
function normalizePhone(value = '') {
  let digits = String(value).replace(/[^\d+]/g, '');
  if (digits.startsWith('+92')) digits = `0${digits.slice(3)}`;
  if (digits.startsWith('92') && digits.length === 12) digits = `0${digits.slice(2)}`;
  return digits.replace(/\D/g, '');
}

const PK_MOBILE = /^03\d{9}$/;

function escapeRegex(text = '') {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Start of today in server time, used to block bookings in the past
function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

module.exports = { ApiError, asyncHandler, normalizePhone, PK_MOBILE, escapeRegex, startOfToday };
