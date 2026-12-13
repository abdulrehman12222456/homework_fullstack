export const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString('en-PK')}`;

export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// 03001234567 becomes 0300 1234567
export function formatPhone(phone = '') {
  return phone.length === 11 ? `${phone.slice(0, 4)} ${phone.slice(4)}` : phone;
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

export const firstName = (name = '') => name.split(' ')[0];

// Today as YYYY-MM-DD in the visitor's own time zone (for date inputs)
export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export const STATUS_LABELS = {
  pending: 'Waiting for reply',
  accepted: 'Confirmed',
  declined: 'Declined',
  cancelled: 'Cancelled',
  completed: 'Completed',
};
