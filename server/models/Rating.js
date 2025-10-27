import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  ratedUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rater: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  score: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  comment: {
    type: String,
    maxlength: 500
  }
}, { timestamps: true });

// Compound index to prevent duplicate ratings
ratingSchema.index({ ratedUser: 1, rater: 1, product: 1 }, { unique: true });

export default mongoose.model('Rating', ratingSchema);