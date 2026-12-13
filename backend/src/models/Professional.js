const mongoose = require('mongoose');
const { AREAS } = require('../config/constants');

const professionalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    // Copied from the user so search and listing stay fast
    name: { type: String, required: true, trim: true },
    service: { type: String, required: true, lowercase: true, trim: true }, // Service slug
    area: { type: String, enum: AREAS, required: true },
    experienceYears: { type: Number, required: true, min: 0, max: 60 },
    hourlyRate: { type: Number, required: true, min: 100, max: 100000 },
    dailyRate: { type: Number, required: true, min: 500, max: 500000 },
    bio: { type: String, required: true, trim: true, maxlength: 600 },
    skills: [{ type: String, trim: true, maxlength: 40 }],
    avatarUrl: { type: String, default: '' },
    verified: { type: Boolean, default: false },
    availableToday: { type: Boolean, default: true },
    workingHours: { type: String, default: '9:00 AM – 6:00 PM' },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    // true for profiles created by the seed script, shown as "Sample profiles" on the site
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

professionalSchema.index({ service: 1, area: 1 });
professionalSchema.index({ rating: -1, reviewCount: -1 });

professionalSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    service: this.service,
    area: this.area,
    experienceYears: this.experienceYears,
    hourlyRate: this.hourlyRate,
    dailyRate: this.dailyRate,
    bio: this.bio,
    skills: this.skills,
    avatarUrl: this.avatarUrl,
    verified: this.verified,
    availableToday: this.availableToday,
    workingHours: this.workingHours,
    rating: this.rating,
    reviewCount: this.reviewCount,
    isSample: this.isSample,
  };
};

module.exports = mongoose.model('Professional', professionalSchema);
