const User = require('../models/User');
const Professional = require('../models/Professional');
const Service = require('../models/Service');
const { signToken, setAuthCookie, clearAuthCookie } = require('../utils/token');
const { ApiError, asyncHandler, normalizePhone, PK_MOBILE } = require('../utils/helpers');

async function ensureUnique(email, phone) {
  const errors = {};
  if (await User.exists({ email })) errors.email = 'An account with this email already exists.';
  if (await User.exists({ phone })) errors.phone = 'An account with this phone number already exists.';
  if (Object.keys(errors).length) throw new ApiError(409, 'This account already exists.', errors);
}

function startSession(res, user) {
  setAuthCookie(res, signToken(user));
}

// POST /api/auth/register/customer
const registerCustomer = asyncHandler(async (req, res) => {
  const { name, email, phone, password, area } = req.body;
  await ensureUnique(email, phone);

  const user = await User.create({ name, email, phone, password, area, role: 'customer' });
  startSession(res, user);
  res.status(201).json({ user: user.toSafeJSON() });
});

// POST /api/auth/register/professional
const registerProfessional = asyncHandler(async (req, res) => {
  const { name, email, phone, password, area, service, experienceYears, hourlyRate, dailyRate, bio } = req.body;

  if (!(await Service.exists({ slug: service }))) {
    throw new ApiError(422, 'Please check the highlighted fields.', { service: 'Choose a service from the list.' });
  }
  await ensureUnique(email, phone);

  const user = await User.create({ name, email, phone, password, area, role: 'professional' });
  try {
    await Professional.create({
      user: user._id,
      name,
      service,
      area,
      experienceYears,
      hourlyRate,
      dailyRate,
      bio,
      skills: [],
      verified: false,
      availableToday: true,
    });
  } catch (err) {
    await User.deleteOne({ _id: user._id }); // keep data consistent if the profile fails
    throw err;
  }

  startSession(res, user);
  res.status(201).json({ user: user.toSafeJSON() });
});

// POST /api/auth/login  { identifier: email or phone, password, role }
const login = asyncHandler(async (req, res) => {
  const { identifier, password, role } = req.body;
  const generic = new ApiError(401, 'Your email, phone number or password is incorrect.');

  let query;
  if (identifier.includes('@')) {
    query = { email: identifier.toLowerCase() };
  } else {
    const phone = normalizePhone(identifier);
    if (!PK_MOBILE.test(phone)) throw generic;
    query = { phone };
  }

  const user = await User.findOne(query).select('+password');
  if (!user || !(await user.comparePassword(password))) throw generic;

  if (user.role !== role) {
    const label = user.role === 'professional' ? 'Professional' : 'Customer';
    throw new ApiError(403, `This is a ${label} account. Choose "${label}" above and log in again.`);
  }

  startSession(res, user);
  res.json({ user: user.toSafeJSON() });
});

// POST /api/auth/logout
const logout = (req, res) => {
  clearAuthCookie(res);
  res.json({ message: 'Logged out.' });
};

// GET /api/auth/me  Returns { user: null } for visitors who are not logged in
const me = asyncHandler(async (req, res) => {
  if (!req.user) return res.json({ user: null });
  const data = { user: req.user.toSafeJSON() };
  if (req.user.role === 'professional') {
    const profile = await Professional.findOne({ user: req.user._id });
    data.professional = profile ? profile.toPublicJSON() : null;
  }
  res.json(data);
});

module.exports = { registerCustomer, registerProfessional, login, logout, me };
