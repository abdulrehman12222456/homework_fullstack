const mongoose = require('mongoose');
const { BOOKING_STATUS, TIME_SLOTS } = require('../config/constants');

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 1023 },
});
const Counter = mongoose.model('Counter', counterSchema);

const bookingSchema = new mongoose.Schema(
  {
    code: { type: String, unique: true }, // For example HW-1024
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    professional: { type: mongoose.Schema.Types.ObjectId, ref: 'Professional', required: true },
    serviceDate: { type: Date, required: true },
    timeSlot: { type: String, enum: TIME_SLOTS, required: true },
    address: { type: String, required: true, trim: true, maxlength: 200 },
    details: { type: String, required: true, trim: true, maxlength: 600 },
    // Rate is copied at booking time so later price changes do not affect it
    hourlyRate: { type: Number, required: true },
    status: { type: String, enum: BOOKING_STATUS, default: 'pending' },
    cancelledBy: { type: String, enum: ['customer', 'professional', null], default: null },
  },
  { timestamps: true }
);

bookingSchema.index({ customer: 1, serviceDate: 1 });
bookingSchema.index({ professional: 1, serviceDate: 1, timeSlot: 1 });

bookingSchema.pre('save', async function assignCode(next) {
  if (this.code) return next();
  // Create the counter once (starting at 1023 so the first code is HW-1024), then add 1
  await Counter.updateOne({ _id: 'booking' }, { $setOnInsert: { seq: 1023 } }, { upsert: true });
  const counter = await Counter.findByIdAndUpdate('booking', { $inc: { seq: 1 } }, { new: true });
  this.code = `HW-${counter.seq}`;
  return next();
});

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
module.exports.Counter = Counter;
