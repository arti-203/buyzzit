import mongoose from 'mongoose';
import Rating from './Rating.js';
import Chat from './Chat.js';
import Product from './Product.js';

const userSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true,
    match: [/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format']
  },
  name: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email format']
  },
  avatar: String,
  location: {
    type: String,
    trim: true
  },
  fcmToken: String // For push notifications
}, { timestamps: true });

// Static method to get average rating
userSchema.statics.getAverageRating = async function (userId) {
  const result = await Rating.aggregate([
    { $match: { ratedUser: new mongoose.Types.ObjectId(userId) } },
    { $group: { _id: null, average: { $avg: "$score" } } }
  ]);
  return result[0]?.average?.toFixed(1) || 0;
};

// Cascade delete user-related data
userSchema.pre('remove', async function (next) {
  await Promise.all([
    Rating.deleteMany({ $or: [{ ratedUser: this._id }, { rater: this._id }] }),
    Chat.deleteMany({ $or: [{ buyer: this._id }, { seller: this._id }] }),
    Product.deleteMany({ seller: this._id })
  ]);
  next();
});

export default mongoose.model('User', userSchema);
