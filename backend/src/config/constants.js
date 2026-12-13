// Shared lists used by the API and sent to the frontend through GET /api/meta.
// Add or remove areas and time slots here; the website updates automatically.

const CITY = 'Lahore, Pakistan';

const AREAS = [
  'Gulberg',
  'Johar Town',
  'Model Town',
  'DHA',
  'Bahria Town',
  'Iqbal Town',
  'Wapda Town',
  'Cantt',
];

const TIME_SLOTS = [
  '9:00 AM – 11:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
];

const BOOKING_STATUS = ['pending', 'accepted', 'declined', 'cancelled', 'completed'];

const ROLES = ['customer', 'professional'];

module.exports = { CITY, AREAS, TIME_SLOTS, BOOKING_STATUS, ROLES };
