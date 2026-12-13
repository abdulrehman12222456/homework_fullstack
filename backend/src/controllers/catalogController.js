const Service = require('../models/Service');
const Professional = require('../models/Professional');
const Review = require('../models/Review');
const { CITY, AREAS, TIME_SLOTS } = require('../config/constants');
const { ApiError, asyncHandler, escapeRegex } = require('../utils/helpers');

async function servicesWithCounts() {
  const [services, counts] = await Promise.all([
    Service.find().sort({ sortOrder: 1, name: 1 }).lean(),
    Professional.aggregate([{ $group: { _id: '$service', count: { $sum: 1 } } }]),
  ]);
  const map = Object.fromEntries(counts.map((c) => [c._id, c.count]));
  return services.map((s) => ({
    slug: s.slug,
    name: s.name,
    description: s.description,
    icon: s.icon,
    professionalCount: map[s.slug] || 0,
  }));
}

// GET /api/meta  Lists the frontend needs for dropdowns and page stats
const getMeta = asyncHandler(async (req, res) => {
  const services = await servicesWithCounts();
  const totalProfessionals = services.reduce((sum, s) => sum + s.professionalCount, 0);
  res.json({ city: CITY, areas: AREAS, timeSlots: TIME_SLOTS, services, totalProfessionals });
});

// GET /api/services
const listServices = asyncHandler(async (req, res) => {
  res.json({ services: await servicesWithCounts() });
});

const SORTS = {
  recommended: { verified: -1, rating: -1, reviewCount: -1, createdAt: 1 },
  'top-rated': { rating: -1, reviewCount: -1 },
  'price-low': { hourlyRate: 1, rating: -1 },
};

// GET /api/professionals?q=&service=&area=&sort=
const listProfessionals = asyncHandler(async (req, res) => {
  const { q, service, area, sort = 'recommended' } = req.query;
  const filter = {};

  if (typeof service === 'string' && service && service !== 'all') filter.service = service.toLowerCase();
  if (typeof area === 'string' && AREAS.includes(area)) filter.area = area;

  if (typeof q === 'string' && q.trim()) {
    const text = q.trim().slice(0, 60);
    const rx = new RegExp(escapeRegex(text), 'i');
    const matchingServices = await Service.find({ name: rx }).select('slug').lean();
    filter.$or = [
      { name: rx },
      { skills: rx },
      { service: { $in: matchingServices.map((s) => s.slug) } },
    ];
  }

  const professionals = await Professional.find(filter).sort(SORTS[sort] || SORTS.recommended).limit(60);
  res.json({ professionals: professionals.map((p) => p.toPublicJSON()) });
});

// GET /api/professionals/:id
const getProfessional = asyncHandler(async (req, res) => {
  const pro = await Professional.findById(req.params.id);
  if (!pro) throw new ApiError(404, 'This professional could not be found.');

  const reviews = await Review.find({ professional: pro._id }).sort({ reviewDate: -1 }).limit(10).lean();
  res.json({
    professional: pro.toPublicJSON(),
    reviews: reviews.map((r) => ({
      id: r._id.toString(),
      authorName: r.authorName,
      authorArea: r.authorArea,
      rating: r.rating,
      comment: r.comment,
      reviewDate: r.reviewDate,
      isSample: r.isSample,
    })),
  });
});

// PATCH /api/professionals/me/availability  { availableToday }
const updateAvailability = asyncHandler(async (req, res) => {
  const pro = await Professional.findOneAndUpdate(
    { user: req.user._id },
    { availableToday: req.body.availableToday },
    { new: true }
  );
  if (!pro) throw new ApiError(404, 'Professional profile not found.');
  res.json({ professional: pro.toPublicJSON() });
});

module.exports = { getMeta, listServices, listProfessionals, getProfessional, updateAvailability };
