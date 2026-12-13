const { body } = require('express-validator');
const { AREAS, TIME_SLOTS, ROLES } = require('../config/constants');
const { normalizePhone, PK_MOBILE } = require('../utils/helpers');

const REQUIRED = 'Please fill in this field.';

const name = body('name')
  .trim()
  .notEmpty().withMessage(REQUIRED)
  .isLength({ min: 2, max: 80 }).withMessage('Name should be 2 to 80 characters.')
  .matches(/^[\p{L} .'’]+$/u).withMessage('Use letters and spaces only.');

const phone = body('phone')
  .trim()
  .notEmpty().withMessage(REQUIRED)
  .customSanitizer(normalizePhone)
  .matches(PK_MOBILE).withMessage('Enter a mobile number like 0300 1234567.');

const email = body('email')
  .trim()
  .notEmpty().withMessage(REQUIRED)
  .isEmail().withMessage('Enter a valid email address.')
  .isLength({ max: 120 })
  .toLowerCase();

const password = body('password')
  .isString()
  .notEmpty().withMessage(REQUIRED)
  .isLength({ min: 8, max: 72 }).withMessage('Use at least 8 characters.')
  .matches(/[A-Za-z]/).withMessage('Include at least one letter.')
  .matches(/\d/).withMessage('Include at least one number.');

const area = (field) => body(field)
  .trim()
  .notEmpty().withMessage(REQUIRED)
  .isIn(AREAS).withMessage('Choose an area from the list.');

const registerCustomer = [name, phone, email, password, area('area')];

const registerProfessional = [
  name,
  phone,
  email,
  password,
  body('service').trim().notEmpty().withMessage(REQUIRED).toLowerCase(),
  body('experienceYears')
    .notEmpty().withMessage(REQUIRED)
    .isInt({ min: 0, max: 60 }).withMessage('Enter years between 0 and 60.')
    .toInt(),
  area('area'),
  body('hourlyRate')
    .notEmpty().withMessage(REQUIRED)
    .isInt({ min: 100, max: 100000 }).withMessage('Enter an hourly rate between PKR 100 and 100,000.')
    .toInt(),
  body('dailyRate')
    .notEmpty().withMessage(REQUIRED)
    .isInt({ min: 500, max: 500000 }).withMessage('Enter a daily rate between PKR 500 and 500,000.')
    .toInt(),
  body('bio')
    .trim()
    .notEmpty().withMessage(REQUIRED)
    .isLength({ min: 20, max: 600 }).withMessage('Write 20 to 600 characters about your work.'),
];

const login = [
  body('identifier').trim().notEmpty().withMessage(REQUIRED).isLength({ max: 120 }),
  body('password').isString().notEmpty().withMessage(REQUIRED).isLength({ max: 72 }),
  body('role').isIn(ROLES).withMessage('Choose Customer or Professional.'),
];

const createBooking = [
  body('professionalId').isMongoId().withMessage('Choose a professional.'),
  body('serviceDate')
    .notEmpty().withMessage(REQUIRED)
    .isISO8601({ strict: true }).withMessage('Choose a valid date.'),
  body('timeSlot').notEmpty().withMessage(REQUIRED).isIn(TIME_SLOTS).withMessage('Choose a time from the list.'),
  body('address')
    .trim()
    .notEmpty().withMessage(REQUIRED)
    .isLength({ min: 5, max: 200 }).withMessage('Enter your full address (5 to 200 characters).'),
  body('details')
    .trim()
    .notEmpty().withMessage(REQUIRED)
    .isLength({ min: 5, max: 600 }).withMessage('Describe the job in 5 to 600 characters.'),
];

const availability = [body('availableToday').isBoolean().withMessage('Send true or false.').toBoolean()];

module.exports = { registerCustomer, registerProfessional, login, createBooking, availability };
