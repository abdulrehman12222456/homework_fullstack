/*
 * Fills the database with the services, sample professionals, reviews,
 * customers and bookings shown in the Figma design.
 * Run with:  npm run seed
 * Warning: this deletes existing data in the Home-Work collections first.
 */
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { isProduction, seedPassword } = require('../config/env');
const User = require('../models/User');
const Service = require('../models/Service');
const Professional = require('../models/Professional');
const Review = require('../models/Review');
const Booking = require('../models/Booking');
const { Counter } = require('../models/Booking');
const data = require('./data');

function daysFromToday(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

async function seed() {
  if (isProduction && !process.argv.includes('--force')) {
    throw new Error('Refusing to seed in production. Run "npm run seed -- --force" if you are sure.');
  }

  await connectDB();

  console.log('[seed] Clearing old data');
  await Promise.all([
    User.deleteMany({}),
    Service.deleteMany({}),
    Professional.deleteMany({}),
    Review.deleteMany({}),
    Booking.deleteMany({}),
    Counter.deleteMany({}),
  ]);

  console.log('[seed] Adding services');
  await Service.insertMany(data.services);

  console.log('[seed] Adding customers');
  const customers = {};
  for (const c of data.customers) {
    // create() runs the password hashing hook
    customers[c.key] = await User.create({ ...c, password: seedPassword, role: 'customer' });
  }

  console.log('[seed] Adding professionals and reviews');
  const pros = {};
  for (const p of data.professionals) {
    const user = await User.create({
      name: p.fullName,
      email: p.email,
      phone: p.phone,
      area: p.area,
      password: seedPassword,
      role: 'professional',
    });
    pros[p.key] = await Professional.create({
      user: user._id,
      name: p.name,
      service: p.service,
      area: p.area,
      experienceYears: p.experienceYears,
      hourlyRate: p.hourlyRate,
      dailyRate: p.dailyRate,
      bio: p.bio,
      skills: p.skills,
      avatarUrl: p.avatarUrl,
      verified: true,
      availableToday: true,
      workingHours: '9:00 AM – 6:00 PM',
      rating: p.rating,
      reviewCount: p.reviewCount,
      isSample: true,
    });
    await Review.insertMany(
      p.reviews.map((r) => ({ ...r, professional: pros[p.key]._id, isSample: true }))
    );
  }

  console.log('[seed] Adding bookings');
  for (const b of data.bookings) {
    await Booking.create({
      customer: customers[b.customer]._id,
      professional: pros[b.professional]._id,
      serviceDate: daysFromToday(b.inDays),
      timeSlot: b.timeSlot,
      address: b.address,
      details: b.details,
      hourlyRate: pros[b.professional].hourlyRate,
      status: b.status,
    });
  }

  console.log('\n[seed] Done. Sample logins (password for all: %s)', seedPassword);
  console.log('  Customer      ahmed@example.com   or 0300 1234567');
  console.log('  Customer      maria@example.com   or 0321 7654321');
  data.professionals.forEach((p) => {
    console.log(`  Professional  ${p.email.padEnd(20)} (${p.name}, ${p.service})`);
  });
}

seed()
  .catch((err) => {
    console.error('[seed] Failed:', err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
