const express = require('express');
const validate = require('../middleware/validate');
const { requireAuth, optionalAuth, requireRole } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');
const rules = require('../validators');
const auth = require('../controllers/authController');
const catalog = require('../controllers/catalogController');
const bookings = require('../controllers/bookingController');

const router = express.Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));

// Auth
router.post('/auth/register/customer', authLimiter, rules.registerCustomer, validate, auth.registerCustomer);
router.post('/auth/register/professional', authLimiter, rules.registerProfessional, validate, auth.registerProfessional);
router.post('/auth/login', authLimiter, rules.login, validate, auth.login);
router.post('/auth/logout', auth.logout);
router.get('/auth/me', optionalAuth, auth.me);

// Catalog (public)
router.get('/meta', catalog.getMeta);
router.get('/services', catalog.listServices);
router.get('/professionals', catalog.listProfessionals);
router.patch(
  '/professionals/me/availability',
  requireAuth,
  requireRole('professional'),
  rules.availability,
  validate,
  catalog.updateAvailability
);
router.get('/professionals/:id', catalog.getProfessional);

// Bookings (logged in)
router.post('/bookings', requireAuth, requireRole('customer'), rules.createBooking, validate, bookings.createBooking);
router.get('/bookings/mine', requireAuth, bookings.myBookings);
router.patch('/bookings/:id/cancel', requireAuth, bookings.cancelBooking);
router.patch('/bookings/:id/accept', requireAuth, bookings.acceptBooking);
router.patch('/bookings/:id/decline', requireAuth, bookings.declineBooking);
router.patch('/bookings/:id/complete', requireAuth, bookings.completeBooking);

module.exports = router;
