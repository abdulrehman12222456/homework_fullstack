const Booking = require('../models/Booking');
const Professional = require('../models/Professional');
const Service = require('../models/Service');
const { ApiError, asyncHandler, startOfToday } = require('../utils/helpers');

const ACTIVE = ['pending', 'accepted'];

// Contact details are only shared once the professional accepts
function toJSON(booking, viewerRole, serviceNames) {
  const pro = booking.professional;
  const customer = booking.customer;
  const shareContact = ['accepted', 'completed'].includes(booking.status);

  return {
    id: booking._id.toString(),
    code: booking.code,
    serviceDate: booking.serviceDate,
    timeSlot: booking.timeSlot,
    details: booking.details,
    hourlyRate: booking.hourlyRate,
    status: booking.status,
    cancelledBy: booking.cancelledBy,
    createdAt: booking.createdAt,
    // Full address goes to the professional only after accepting
    address: viewerRole === 'customer' || shareContact ? booking.address : null,
    area: customer?.area || null,
    professional: pro && {
      id: pro._id.toString(),
      name: pro.name,
      service: pro.service,
      serviceName: serviceNames[pro.service] || pro.service,
      area: pro.area,
      avatarUrl: pro.avatarUrl,
      phone: viewerRole === 'customer' && shareContact ? pro.user?.phone || null : null,
    },
    customer: customer && {
      name: customer.name,
      area: customer.area,
      phone: viewerRole === 'professional' && shareContact ? customer.phone : null,
    },
  };
}

async function serviceNameMap() {
  const services = await Service.find().select('slug name').lean();
  return Object.fromEntries(services.map((s) => [s.slug, s.name]));
}

async function loadBooking(id) {
  return Booking.findById(id)
    .populate('customer', 'name area phone')
    .populate({ path: 'professional', populate: { path: 'user', select: 'phone' } });
}

// POST /api/bookings  (customer)
const createBooking = asyncHandler(async (req, res) => {
  const { professionalId, serviceDate, timeSlot, address, details } = req.body;

  const pro = await Professional.findById(professionalId);
  if (!pro) throw new ApiError(404, 'This professional could not be found.');

  const date = new Date(`${serviceDate.slice(0, 10)}T00:00:00`);
  const maxDate = new Date(startOfToday());
  maxDate.setDate(maxDate.getDate() + 90);
  if (Number.isNaN(date.getTime()) || date < startOfToday()) {
    throw new ApiError(422, 'Please check the highlighted fields.', { serviceDate: 'Choose today or a later date.' });
  }
  if (date > maxDate) {
    throw new ApiError(422, 'Please check the highlighted fields.', { serviceDate: 'You can book up to 90 days ahead.' });
  }

  const clash = await Booking.exists({ professional: pro._id, serviceDate: date, timeSlot, status: { $in: ACTIVE } });
  if (clash) {
    throw new ApiError(409, 'This time is already booked.', {
      timeSlot: `${pro.name} is already booked at this time. Please choose another time.`,
    });
  }

  const booking = await Booking.create({
    customer: req.user._id,
    professional: pro._id,
    serviceDate: date,
    timeSlot,
    address,
    details,
    hourlyRate: pro.hourlyRate,
  });

  const full = await loadBooking(booking._id);
  res.status(201).json({ booking: toJSON(full, 'customer', await serviceNameMap()) });
});

// GET /api/bookings/mine  Customer: their bookings. Professional: their jobs.
const myBookings = asyncHandler(async (req, res) => {
  let filter;
  if (req.user.role === 'customer') {
    filter = { customer: req.user._id };
  } else {
    const pro = await Professional.findOne({ user: req.user._id }).select('_id');
    if (!pro) return res.json({ bookings: [] });
    filter = { professional: pro._id };
  }

  const bookings = await Booking.find(filter)
    .sort({ serviceDate: 1, createdAt: -1 })
    .populate('customer', 'name area phone')
    .populate({ path: 'professional', populate: { path: 'user', select: 'phone' } });

  const names = await serviceNameMap();
  res.json({ bookings: bookings.map((b) => toJSON(b, req.user.role, names)) });
});

// Checks that the logged in user owns this booking
async function findOwned(req) {
  const booking = await loadBooking(req.params.id);
  if (!booking) throw new ApiError(404, 'Booking not found.');

  if (req.user.role === 'customer') {
    if (!booking.customer._id.equals(req.user._id)) throw new ApiError(404, 'Booking not found.');
  } else if (!booking.professional.user._id.equals(req.user._id)) {
    throw new ApiError(404, 'Booking not found.');
  }
  return booking;
}

function moveTo(nextStatus, allowedFrom, role) {
  return asyncHandler(async (req, res) => {
    if (req.user.role !== role) throw new ApiError(403, 'You do not have access to this action.');

    const booking = await findOwned(req);
    if (!allowedFrom.includes(booking.status)) {
      throw new ApiError(409, `This booking is already ${booking.status}.`);
    }

    booking.status = nextStatus;
    if (nextStatus === 'cancelled') booking.cancelledBy = role;
    await booking.save();

    res.json({ booking: toJSON(booking, req.user.role, await serviceNameMap()) });
  });
}

module.exports = {
  createBooking,
  myBookings,
  cancelBooking: moveTo('cancelled', ACTIVE, 'customer'),
  acceptBooking: moveTo('accepted', ['pending'], 'professional'),
  declineBooking: moveTo('declined', ['pending'], 'professional'),
  completeBooking: moveTo('completed', ['accepted'], 'professional'),
};
