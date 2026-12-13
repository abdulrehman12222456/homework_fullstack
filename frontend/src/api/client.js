// Small wrapper around fetch. The login cookie is sent automatically (credentials: include).
const BASE = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

async function request(path, { method = 'GET', body, params } = {}) {
  let url = `${BASE}${path}`;
  if (params) {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
    ).toString();
    if (query) url += `?${query}`;
  }

  let res;
  try {
    res = await fetch(url, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Please check that the backend is running.');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.message || 'Something went wrong.', data.errors);
  return data;
}

export const api = {
  // Lists for dropdowns and stats
  meta: () => request('/meta'),

  // Auth
  me: () => request('/auth/me'),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  registerCustomer: (body) => request('/auth/register/customer', { method: 'POST', body }),
  registerProfessional: (body) => request('/auth/register/professional', { method: 'POST', body }),

  // Professionals
  professionals: (params) => request('/professionals', { params }),
  professional: (id) => request(`/professionals/${id}`),
  setAvailability: (availableToday) =>
    request('/professionals/me/availability', { method: 'PATCH', body: { availableToday } }),

  // Bookings
  createBooking: (body) => request('/bookings', { method: 'POST', body }),
  myBookings: () => request('/bookings/mine'),
  updateBooking: (id, action) => request(`/bookings/${id}/${action}`, { method: 'PATCH' }),
};
