const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    professional: { type: mongoose.Schema.Types.ObjectId, ref: 'Professional', required: true },
    authorName: { type: String, required: true, trim: true, maxlength: 60 },
    authorArea: { type: String, trim: true, maxlength: 60 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 600 },
    reviewDate: { type: Date, default: Date.now },
    // true for reviews created by the seed script, shown as "Sample review" on the site
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

reviewSchema.index({ professional: 1, reviewDate: -1 });

module.exports = mongoose.model('Review', reviewSchema);
