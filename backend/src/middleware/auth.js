const User = require('../models/User');
const { COOKIE_NAME, verifyToken } = require('../utils/token');
const { ApiError, asyncHandler } = require('../utils/helpers');

// Reads the login cookie and attaches the user to req.user
const requireAuth = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new ApiError(401, 'Please log in to continue.');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, 'Your session has expired. Please log in again.');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new ApiError(401, 'Please log in to continue.');

  req.user = user;
  next();
});

// Allows only the listed roles, for example requireRole('customer')
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have access to this action.'));
  }
  return next();
};

// Like requireAuth, but visitors without a valid cookie simply get req.user = null
const optionalAuth = asyncHandler(async (req, res, next) => {
  req.user = null;
  const token = req.cookies?.[COOKIE_NAME];
  if (token) {
    try {
      const payload = verifyToken(token);
      req.user = await User.findById(payload.sub);
    } catch {
      req.user = null;
    }
  }
  next();
});

module.exports = { requireAuth, optionalAuth, requireRole };
