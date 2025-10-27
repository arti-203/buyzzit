import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: String,
  images: [String],
  location: String,
  negotiations: [{ 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Negotiation'
  }],
  views: { type: Number, default: 0 }
}, { timestamps: true });

productSchema.index({ title: 'text', description: 'text' });
export default mongoose.model('Product', productSchema);